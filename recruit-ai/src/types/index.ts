// ─── Auth ──────────────────────────────────────────────────────────────────

export type UserRole = 'super_admin' | 'recruiter' | 'hiring_manager' | 'interviewer' | 'read_only' | 'candidate';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatarUrl?: string;
  tenantId: string;
  tenantName: string;
}

// ─── Jobs ──────────────────────────────────────────────────────────────────

export type JobStatus = 'draft' | 'live' | 'paused' | 'filled' | 'archived';
export type SeniorityLevel = 'Intern' | 'Junior' | 'Mid' | 'Senior' | 'Staff' | 'Principal' | 'Director';

export interface JobCompetencies {
  requiredSkills: string[];
  preferredSkills: string[];
  seniorityLevel: SeniorityLevel;
  industry: string;
  experienceBands: string;
}

export interface Job {
  id: string;
  title: string;
  department: string;
  location: string;
  remoteType: 'onsite' | 'remote' | 'hybrid';
  salaryRange?: string;
  jdText: string;
  competencies?: JobCompetencies;
  status: JobStatus;
  applicantCount: number;
  stageBreakdown: Record<CandidateStage, number>;
  postedAt: string;
  createdAt: string;
  tenantId: string;
}

// ─── Candidates ────────────────────────────────────────────────────────────

export type CandidateStage = 'applied' | 'ai_screened' | 'pre_screen' | 'interview' | 'offer' | 'hired' | 'rejected';
export type Recommendation = 'Interview' | 'Hold' | 'Reject';

export interface ScoreDimension {
  label: string;
  score: number;
  rationale: string;
}

export interface AIAnalysis {
  overallScore: number;
  recommendation: Recommendation;
  dimensions: ScoreDimension[];
  rationale: string;
  strengths: string[];
  gaps: string[];
  analyzedAt: string;
}

export interface Candidate {
  id: string;
  name: string;
  email: string;
  phone?: string;
  location: string;
  currentTitle: string;
  yearsOfExperience: number;
  skills: string[];
  avatarUrl?: string;
  resumeUrl?: string;
  linkedinUrl?: string;
  stage: CandidateStage;
  jobId: string;
  jobTitle: string;
  aiAnalysis?: AIAnalysis;
  preScreenSummary?: PreScreenSummary;
  appliedAt: string;
  tenantId: string;
}

// ─── Pre-Screens ───────────────────────────────────────────────────────────

export type PreScreenStatus = 'pending' | 'in_progress' | 'completed' | 'expired';

export interface PreScreenMessage {
  id: string;
  role: 'agent' | 'candidate';
  content: string;
  timestamp: string;
  questionIndex?: number;
}

export interface PreScreenSummary {
  summary: string;
  insights: string[];
  completedAt: string;
  duration: number; // minutes
  questionsAnswered: number;
  totalQuestions: number;
}

export interface PreScreenSession {
  id: string;
  candidateId: string;
  candidateName: string;
  jobId: string;
  jobTitle: string;
  status: PreScreenStatus;
  messages: PreScreenMessage[];
  summary?: PreScreenSummary;
  inviteUrl: string;
  token: string;
  createdAt: string;
  completedAt?: string;
}

// ─── Interview Kits ────────────────────────────────────────────────────────

export type InterviewRound = 'screening' | 'technical' | 'cultural' | 'leadership' | 'final';
export type ScorecardRecommendation = 'strong_yes' | 'yes' | 'leaning_yes' | 'no' | 'strong_no';

export interface InterviewQuestion {
  id: string;
  competency: string;
  question: string;
  followUps: string[];
  scoringRubric: string;
  notes?: string;
  score?: number; // 1-5
}

export interface Scorecard {
  interviewerId: string;
  interviewerName: string;
  scores: { questionId: string; score: number; notes: string }[];
  recommendation: ScorecardRecommendation;
  overallNotes: string;
  submittedAt?: string;
}

export interface InterviewKit {
  id: string;
  token: string;
  jobId: string;
  jobTitle: string;
  candidateId: string;
  candidateName: string;
  round: InterviewRound;
  interviewers: { id: string; name: string; email: string }[];
  questions: InterviewQuestion[];
  scorecards: Scorecard[];
  candidateSummary: string;
  scheduledAt?: string;
  createdAt: string;
}

// ─── Scheduling ─────────────────────────────────────────────────────────────

export interface TimeSlot {
  id: string;
  start: string; // ISO
  end: string;   // ISO
  available: boolean;
}

export interface ScheduleToken {
  token: string;
  jobTitle: string;
  companyName: string;
  round: string;
  duration: number; // minutes
  format: 'video' | 'phone' | 'onsite';
  interviewers: string[];
  candidateName: string;
  slots: TimeSlot[];
}

// ─── Analytics ─────────────────────────────────────────────────────────────

export interface FunnelStage {
  label: string;
  count: number;
  conversionRate?: number;
}

export interface SourceMetric {
  source: string;
  applications: number;
  interviews: number;
  hired: number;
  conversionRate: number;
}

export interface AnalyticsOverview {
  timeToHire: { value: number; change: number; unit: string };
  timeToShortlist: { value: number; changeLabel: string; unit: string };
  offerAcceptRate: { value: number; change: number };
  interviewOfferRatio: { value: number; change: number };
  funnel: FunnelStage[];
  sources: SourceMetric[];
  periodStart: string;
  periodEnd: string;
}

// ─── Candidate Portal ──────────────────────────────────────────────────────

export interface ApplicationTimeline {
  stage: string;
  label: string;
  date: string;
  active: boolean;
  completed: boolean;
}

export interface CandidateApplication {
  id: string;
  jobTitle: string;
  companyName: string;
  companyLogo?: string;
  stage: CandidateStage;
  nextStep?: string;
  nextStepDate?: string;
  scheduleToken?: string;
  preScreenToken?: string;
  timeline: ApplicationTimeline[];
  appliedAt: string;
}

export interface RejectionFeedback {
  applicationId: string;
  jobTitle: string;
  companyName: string;
  overallScore: number;
  summary: string;
  strengths: string[];
  gaps: string[];
  suggestions: string[];
  generatedAt: string;
}

// ─── UI Helpers ────────────────────────────────────────────────────────────

export interface ActionItem {
  id: string;
  type: 'new_candidates' | 'pre_screen_complete' | 'feedback_missing' | 'offer_pending';
  text: string;
  link: string;
  timestamp: string;
}

export interface Notification {
  id: string;
  title: string;
  body: string;
  read: boolean;
  createdAt: string;
  link?: string;
}
