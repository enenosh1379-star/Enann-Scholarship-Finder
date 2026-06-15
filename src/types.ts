export type ScholarshipCategory = 'academic' | 'seminary';

export interface Scholarship {
  id: string;
  title: string;
  provider: string;
  amount: string;
  deadline: string;
  eligibility: string;
  description: string;
  officialUrl: string;
  category: ScholarshipCategory;
  level: string[]; // e.g. ['Undergraduate', 'Graduate', 'Doctoral', 'M.Div']
  religionOrDenomination?: string; // Optional: relevant for theological/seminary scholarships
  scope?: 'Local' | 'International' | 'Both'; // Regional scope of the grant
}

export interface UserProfile {
  educationType: 'academic' | 'seminary' | 'both';
  studyLevel: string; // e.g. 'Undergraduate' | 'Graduate' | 'Doctoral' | 'M.Div'
  fieldsOfInterest: string;
  religionOrDenomination: string;
}

export interface ScholarshipTask {
  id: string;
  text: string;
  completed: boolean;
}

export interface SavedScholarship {
  scholarshipId: string;
  scholarship: Scholarship; // backup copy of full data so dynamic AI opportunities remain saved!
  status: 'saved' | 'interested' | 'preparing' | 'submitted' | 'accepted';
  notes: string;
  rating?: number; // scale 1-5
  tasks: ScholarshipTask[];
  savedAt: string;
}

export interface SponsorshipInquiry {
  id: string;
  orgName: string;
  contactName: string;
  email: string;
  supportType: 'financial' | 'matching_grant' | 'mentorship' | 'book_allowance' | 'other';
  message: string;
  submittedAt: string;
  status: 'pending' | 'reviewing' | 'connected';
}
