import express, { Request, Response } from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import * as dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-initialized Gemini client with safety guards to prevent crash-on-startup if key is absent.
let aiClient: any = null;

function getGeminiClient() {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY is not configured on the system. Please register your key under AI Studio Settings > Secrets.");
    }
    aiClient = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build'
        }
      }
    });
  }
  return aiClient;
}

// Health check endpoint
app.get("/api/health", (req: Request, res: Response) => {
  res.json({ status: "healthy", timestamp: new Date().toISOString() });
});

// Grounded search endpoint using gemini-3.5-flash with Google Search tool enabled
app.post("/api/scholarships/search-grounded", async (req: Request, res: Response) => {
  try {
    const { educationType, studyLevel, fieldsOfInterest, religionOrDenomination } = req.body;

    const queryInfo = `
      - Education Focus: ${educationType === 'both' ? 'Traditional Academic AND Seminary / Theology Studies' : educationType}
      - Degree Level: ${studyLevel || 'All degrees'}
      - Areas of Interest: ${fieldsOfInterest || 'General academic/religious studies'}
      - Faith/Denomination: ${religionOrDenomination || 'No restriction / open to all'}
    `;

    const promptText = `
      You are a specialized financial aid assistant. Your goal is to find active, real-world, and official scholarships that provide free funding EXCLUSIVELY for traditional academic studies and religious/theological seminaries.
      Do not suggest general financial loans or paid fellowships with post-grad work commitments. Return only free gift funding.
      
      User Eligibility Profile:
      ${queryInfo}

      Use the Google Search tool to look up current, real-world scholarships matching this profile.
      Then, map the search results into a clean structured schema. Ensure every record is accurate and points to a real URL.
      
      Classify each scholarship's category precisely as 'academic' or 'seminary'.
    `;

    const ai = getGeminiClient();
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: promptText,
      config: {
        // Activate real-time Google Search grounding to discover accurate live deadlines & URLs
        tools: [{ googleSearch: {} }],
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            scholarships: {
              type: Type.ARRAY,
              description: "List of real scholarships discovered through Google Search grounding",
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { 
                    type: Type.STRING, 
                    description: "Explicit official title of the scholarship" 
                  },
                  provider: { 
                    type: Type.STRING, 
                    description: "The organization, foundation, or university sponsoring the fund" 
                  },
                  amount: { 
                    type: Type.STRING, 
                    description: "Specific award amount, stipend, or tuition coverage value (e.g. '$10,000' or 'Full Tuition')" 
                  },
                  deadline: { 
                    type: Type.STRING, 
                    description: "Typical or upcoming deadline date (e.g. 'November 15, 2026' or 'Varies')" 
                  },
                  eligibility: { 
                    type: Type.STRING, 
                    description: "Specific academic, financial, or faith criteria needed to apply" 
                  },
                  description: { 
                    type: Type.STRING, 
                    description: "Brief 2-3 sentence overview of what the funding covers and the mission" 
                  },
                  officialUrl: { 
                    type: Type.STRING, 
                    description: "Actual official homepage URL where users can apply" 
                  },
                  category: { 
                    type: Type.STRING, 
                    enum: ["academic", "seminary"],
                    description: "Broad category: traditional academic or theological seminary studies" 
                  },
                  level: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING },
                    description: "Level of study, e.g. ['Undergraduate'], ['Graduate', 'M.Div'], ['Doctoral']"
                  },
                  religionOrDenomination: {
                    type: Type.STRING,
                    description: "Faith standard if it's a seminary scholarship (e.g. 'Christian / Evangelical', 'Jewish', 'Interfaith' or 'General')"
                  }
                },
                required: ["title", "provider", "amount", "deadline", "eligibility", "description", "officialUrl", "category", "level"]
              }
            }
          },
          required: ["scholarships"]
        }
      }
    });

    const replyText = response.text;
    if (!replyText) {
      throw new Error("Empty response returned from Google Gemini.");
    }

    const data = JSON.parse(replyText.trim());
    res.json(data);
  } catch (error: any) {
    console.error("Grounded Search API Error:", error);
    res.status(500).json({
      error: "Failed to generate grounded scholarship suggestions.",
      message: error.message || "An unknown server error occurred.",
      isConfigError: error.message?.includes("GEMINI_API_KEY")
    });
  }
});

// Configure Vite or Static files depending on environment
async function setupViteOrStatic() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
    console.log("Mounted Vite development middleware.");
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req: Request, res: Response) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
    console.log(`Serving static files from ${distPath}`);
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server listening at http://localhost:${PORT}`);
  });
}

setupViteOrStatic().catch((err) => {
  console.error("Failed to start server:", err);
});
