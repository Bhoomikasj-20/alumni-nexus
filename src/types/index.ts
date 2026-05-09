// Shared TypeScript types for AlumniNexus

export type Role = "STUDENT" | "ALUMNI" | "ADMIN" | "FACULTY" | "RECRUITER" | "SUPER_ADMIN";

export type VerificationStatus = "PENDING" | "UNDER_REVIEW" | "VERIFIED" | "REJECTED";

export type EventType = "WEBINAR" | "REUNION" | "TALK" | "NETWORKING" | "WORKSHOP" | "CAREER_FAIR";

export type JobType = "FULLTIME" | "INTERNSHIP" | "CONTRACT" | "PARTTIME";

export type SessionStatus = "PENDING" | "ACCEPTED" | "DECLINED" | "COMPLETED";

export type NotifType = "MESSAGE" | "MENTORING" | "EVENT" | "JOB" | "NEWSLETTER" | "SYSTEM" | "DONATION";

export interface User {
  id: string;
  email: string;
  role: Role;
  isVerified: boolean;
  profile: Profile;
  createdAt: string;
}

export interface Profile {
  id: string;
  userId: string;
  firstName: string;
  lastName: string;
  avatar?: string;
  bio?: string;
  phone?: string;
  linkedinUrl?: string;
  githubUrl?: string;
  twitterUrl?: string;
  portfolioUrl?: string;
  location?: string;
  city?: string;
  country?: string;
  skills: string[];
  interests: string[];
  isProfilePublic: boolean;
}

export interface AlumniProfile {
  id: string;
  userId: string;
  user: User;
  graduationYear: number;
  rollNumber?: string;
  degree: string;
  branch: string;
  institution: string;
  currentCompany?: string;
  currentRole?: string;
  industry?: string;
  experience?: number;
  isOpenToMentor: boolean;
  verificationStatus: VerificationStatus;
}

export interface Event {
  id: string;
  title: string;
  description: string;
  type: EventType;
  date: string;
  endDate?: string;
  location?: string;
  isOnline: boolean;
  meetingLink?: string;
  coverImage?: string;
  maxAttendees?: number;
  rsvpCount: number;
  institutionId: string;
  createdBy: string;
  createdAt: string;
}

export interface Job {
  id: string;
  title: string;
  company: string;
  description: string;
  type: JobType;
  location?: string;
  isRemote: boolean;
  salary?: string;
  skills: string[];
  applyLink?: string;
  postedBy: AlumniProfile;
  createdAt: string;
  applicationCount: number;
}

export interface MentoringSession {
  id: string;
  mentor: AlumniProfile;
  mentee: User;
  status: SessionStatus;
  scheduledAt?: string;
  duration?: number;
  meetingLink?: string;
  topic: string;
  notes?: string;
  feedback?: string;
  rating?: number;
  type: "VIDEO" | "CAMPUS_VISIT" | "CHAT" | "PHONE";
  createdAt: string;
}

export interface ChatMessage {
  id: string;
  roomId: string;
  senderId: string;
  senderName: string;
  senderAvatar?: string;
  content: string;
  type: "TEXT" | "IMAGE" | "FILE" | "VOICE";
  fileUrl?: string;
  replyToId?: string;
  isDeleted: boolean;
  createdAt: string;
}

export interface Notification {
  id: string;
  type: NotifType;
  title: string;
  body: string;
  isRead: boolean;
  createdAt: string;
}

export interface Fundraiser {
  id: string;
  title: string;
  description: string;
  targetAmount: number;
  raisedAmount: number;
  coverImage?: string;
  deadline?: string;
  status: "ACTIVE" | "COMPLETED" | "CANCELLED";
  donorCount: number;
  createdAt: string;
}

export interface KPIData {
  totalAlumni: number;
  verifiedAlumni: number;
  activeUsers: number;
  newRegistrations: number;
  totalEvents: number;
  activeJobs: number;
  mentoringSessions: number;
  fundraisingTotal: number;
}

export interface AnalyticsPoint {
  date: string;
  value: number;
  label?: string;
}

export interface StudentCandidate {
  id: string;
  name: string;
  email: string;
  rollNumber: string;
  degree: string;
  branch: string;
  year: number;
  graduationYear: number;
  gpa: number;
  skills: string[];
  interests: string[];
  projects: number;
  internships: number;
  certifications: number;
  publications: number;
  hackathons: number;
  leadershipRoles: number;
  attendance: number;
  location: string;
  documentName?: string;
  documentSummary?: string;
  score: number;
  rank: number;
  status: "READY" | "REVIEW" | "SHORTLISTED";
  createdAt: string;
  updatedAt: string;
}

export interface AppData {
  alumni: AlumniProfile[];
  events: Event[];
  jobs: Job[];
  sessions: MentoringSession[];
  messages: ChatMessage[];
  notifications: Notification[];
  fundraisers: Fundraiser[];
  kpi: KPIData;
  engagement: AnalyticsPoint[];
  alumniGrowth: AnalyticsPoint[];
  industryData: { name: string; value: number; color: string }[];
  students: StudentCandidate[];
}
