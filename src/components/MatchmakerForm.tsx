import React, { useState, useEffect } from 'react';
import { Sparkles, GraduationCap, Compass, HelpCircle, Loader2, BookOpen, AlertTriangle } from 'lucide-react';
import { Scholarship, UserProfile } from '../types';

interface MatchmakerFormProps {
  onResultsFound: (results: Scholarship[]) => void;
}

export function MatchmakerForm({ onResultsFound }: MatchmakerFormProps) {
  const [profile, setProfile] = useState<UserProfile>({
    educationType: 'both',
    studyLevel: 'Graduate',
    fieldsOfInterest: '',
    religionOrDenomination: ''
  });

  const [loading, setLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const loadingPhrases = [
    "Spinning up Gemini 3.5 Flash...",
    "Querying Google Search Grounding for active funding programs...",
    "Crawling traditional university trusts and divinity foundations...",
    "Validating eligibility conditions and dead-links...",
    "Structuring results into neat categories..."
  ];

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (loading) {
      interval = setInterval(() => {
        setLoadingStep((prev) => (prev + 1) % loadingPhrases.length);
      }, 2500);
    } else {
      setLoadingStep(0);
    }
    return () => clearInterval(interval);
  }, [loading]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/scholarships/search-grounded', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(profile)
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Failed to contact Gemini Matchmaker server.");
      }

      const data = await response.json();
      if (data && Array.isArray(data.scholarships)) {
        // Enforce UUID fields for dynamic entries
        const matchedWithIds = data.scholarships.map((s: any, idx: number) => ({
          ...s,
          id: s.id || `dynamic-matched-${Date.now()}-${idx}`
        }));
        onResultsFound(matchedWithIds);
      } else {
        throw new Error("No scholarships found or incorrect JSON formatting from model.");
      }
    } catch (err: any) {
      console.error(err);
      setError(err.message || "An unexpected matchmaker error occurred.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div id="ai-matchmaker" className="bg-slate-900 text-white rounded-3xl p-6 md:p-8 shadow-xl border border-slate-800 relative overflow-hidden">
      {/* Absolute Decorative Glow */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl -z-10" />
      <div className="absolute -bottom-10 -left-10 w-60 h-60 bg-amber-500/5 rounded-full blur-2xl -z-10" />

      <div className="flex items-center space-x-3 mb-6">
        <div className="p-2.5 rounded-2xl bg-indigo-500/20 text-indigo-400 border border-indigo-500/30">
          <Sparkles className="w-5.5 h-5.5" />
        </div>
        <div>
          <span className="text-xs text-indigo-400 font-bold uppercase tracking-wider">Powered by Gemini 3.5 Flash & Grounding</span>
          <h2 className="text-xl font-bold font-sans tracking-tight text-white m-0">AI Interactive Matchmaker</h2>
        </div>
      </div>

      <p className="text-sm text-slate-300 mb-6 max-w-2xl leading-relaxed">
        Describe your exact background and theological or academic interests. Our matchmaker connects to Gemini with <strong>Google Search Grounding</strong> to discover live, active, and actual free funding directories currently on the web.
      </p>

      {error && (
        <div className="bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs rounded-xl p-4 mb-6 flex items-start space-x-3">
          <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-rose-400" />
          <div className="flex-1">
            <h4 className="font-bold mb-0.5 text-rose-200">Matchmaker Error</h4>
            <p className="leading-relaxed">{error}</p>
            {error.includes("GEMINI_API_KEY") && (
              <p className="mt-2 font-medium text-amber-200">
                To bypass, use the pre-loaded curated scholarships or assign a live GEMINI_API_KEY in the Secrets menu.
              </p>
            )}
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Education focus selection */}
          <div className="flex flex-col">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">My Education Category</label>
            <div className="grid grid-cols-3 gap-3">
              <button
                type="button"
                onClick={() => setProfile({ ...profile, educationType: 'academic' })}
                className={`py-3.5 px-3 rounded-2xl text-xs font-bold border transition-all flex flex-col items-center justify-center space-y-1.5 ${
                  profile.educationType === 'academic'
                    ? 'bg-indigo-600 border-indigo-500 text-white shadow-lg shadow-indigo-600/15'
                    : 'bg-slate-800/50 border-slate-700/60 text-slate-300 hover:bg-slate-800'
                }`}
              >
                <GraduationCap className="w-5 h-5" />
                <span>Traditional Academic</span>
              </button>
              
              <button
                type="button"
                onClick={() => setProfile({ ...profile, educationType: 'seminary' })}
                className={`py-3.5 px-3 rounded-2xl text-xs font-bold border transition-all flex flex-col items-center justify-center space-y-1.5 ${
                  profile.educationType === 'seminary'
                    ? 'bg-amber-600 border-amber-500 text-white shadow-lg shadow-amber-600/15'
                    : 'bg-slate-800/50 border-slate-700/60 text-slate-300 hover:bg-slate-800'
                }`}
              >
                <Compass className="w-5 h-5" />
                <span>Seminary / Divinity</span>
              </button>

              <button
                type="button"
                onClick={() => setProfile({ ...profile, educationType: 'both' })}
                className={`py-3.5 px-3 rounded-2xl text-xs font-bold border transition-all flex flex-col items-center justify-center space-y-1.5 ${
                  profile.educationType === 'both'
                    ? 'bg-slate-700 border-slate-600 text-white'
                    : 'bg-slate-800/50 border-slate-700/60 text-slate-300 hover:bg-slate-800'
                }`}
              >
                <BookOpen className="w-5 h-5" />
                <span>Joint / Search Both</span>
              </button>
            </div>
          </div>

          {/* Degree Study level */}
          <div className="flex flex-col">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Undergraduate or Higher Degree Level</label>
            <div className="grid grid-cols-2 gap-3">
              {['Undergraduate', 'Graduate', 'M.Div', 'Doctoral'].map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setProfile({ ...profile, studyLevel: lvl })}
                  className={`py-2 rounded-xl text-xs font-semibold border transition-all ${
                    profile.studyLevel === lvl
                      ? 'bg-indigo-600/20 border-indigo-500 text-white'
                      : 'bg-slate-800/50 border-slate-700/60 text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  {lvl} {lvl === 'M.Div' ? '(Theological Equiv.)' : ''}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Specific Fields of Study */}
          <div className="flex flex-col">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Fields of Interest / Focus Area</label>
            <input
              type="text"
              value={profile.fieldsOfInterest}
              onChange={(e) => setProfile({ ...profile, fieldsOfInterest: e.target.value })}
              placeholder="e.g. Classical Philosophy, Biblical Hebrew, Biomedical Sciences, History"
              className="px-4 py-2.5 bg-slate-800/50 border border-slate-700 rounded-xl focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-hidden transition-all text-sm text-white placeholder-slate-500"
            />
          </div>

          {/* Religious Affiliation / Denomination if applicable */}
          <div className="flex flex-col">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Religious Affiliation (Optional - for Seminary funding)</label>
            <input
              type="text"
              value={profile.religionOrDenomination}
              onChange={(e) => setProfile({ ...profile, religionOrDenomination: e.target.value })}
              placeholder="e.g. Christian (Evangelical), Roman Catholic, Conservative Jewish, Interfaith"
              className="px-4 py-2.5 bg-slate-800/50 border border-slate-700 rounded-xl focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-hidden transition-all text-sm text-white placeholder-slate-500"
            />
          </div>
        </div>

        {/* Action Button */}
        <div className="pt-4 flex items-center justify-between border-t border-slate-800">
          <div className="hidden md:flex items-center space-x-2 text-xs text-slate-400">
            <HelpCircle className="w-4 h-4 text-indigo-400 shrink-0" />
            <span>Search grounding automatically checks Google to bypass template-only static records.</span>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full md:w-auto bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-700 text-white font-bold text-sm px-8 py-3 rounded-xl shadow-lg shadow-indigo-600/20 transition-all flex items-center justify-center space-x-2 shrink-0"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin text-white" />
                <span>Querying...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>Generate Grounded Matches</span>
              </>
            )}
          </button>
        </div>
      </form>

      {/* Structured Loading View */}
      {loading && (
        <div className="absolute inset-0 bg-slate-900/95 flex flex-col items-center justify-center p-6 text-center transition-all duration-300">
          <Loader2 className="w-10 h-10 animate-spin text-indigo-500 mb-4" />
          <h3 className="text-base font-bold text-white mb-2 font-sans">Contacting AI Services</h3>
          <p className="text-sm text-indigo-200 animate-pulse max-w-sm font-medium">
            {loadingPhrases[loadingStep]}
          </p>
          <span className="text-[10px] text-slate-500 mt-6">This can take up to 10 seconds as we run real grounded queries</span>
        </div>
      )}
    </div>
  );
}
