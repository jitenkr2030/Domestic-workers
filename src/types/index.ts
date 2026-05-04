export type UserRole = 'worker' | 'client' | 'admin';

export type WorkerAvailability = 'available' | 'busy' | 'unavailable';

export type VerificationStatus = 'pending' | 'in_review' | 'verified' | 'rejected';

export type ExperienceLevel = '0-2' | '2-5' | '5+';

export type WorkTypePreference = 'live-in' | 'live-out' | 'both';

export type JobUrgency = 'urgent' | 'normal';

export type JobStatus = 'open' | 'filled' | 'cancelled';

export type ApplicationStatus = 'applied' | 'reviewed' | 'interview' | 'accepted' | 'rejected';

export type PaymentStatus = 'pending' | 'paid' | 'failed';

export type AgreementStatus = 'draft' | 'pending_worker' | 'pending_client' | 'signed' | 'expired' | 'cancelled';

export type NotificationType = 'job_match' | 'application' | 'message' | 'payment' | 'verification' | 'agreement' | 'system';

export type NotificationStatus = 'unread' | 'read';

export interface User {
  id: string;
  email: string;
  password: string;
  role: UserRole;
  phone: string;
  createdAt: string;
}

export interface WorkerProfile {
  id: string;
  userId: string;
  name: string;
  photo: string;
  skills: string[];
  experience: ExperienceLevel;
  preferredLocation: string;
  workType: WorkTypePreference;
  hourlyRate: number;
  availability: WorkerAvailability;
  kycStatus: VerificationStatus;
  policeVerification: VerificationStatus;
  trustScore: number;
  bio: string;
  aadhaarNumber?: string;
  address?: string;
}

export interface ClientProfile {
  id: string;
  userId: string;
  name: string;
  address: string;
  preferredArea: string;
}

export interface Job {
  id: string;
  clientId: string;
  clientName: string;
  workType: string;
  salaryMin: number;
  salaryMax: number;
  location: string;
  householdSize: string;
  workTiming: string;
  urgency: JobUrgency;
  specialRequirements: string;
  status: JobStatus;
  createdAt: string;
}

export interface Application {
  id: string;
  jobId: string;
  workerId: string;
  workerName: string;
  clientId: string;
  status: ApplicationStatus;
  message: string;
  createdAt: string;
}

export interface Message {
  id: string;
  senderId: string;
  senderName: string;
  content: string;
  createdAt: string;
}

export interface Chat {
  id: string;
  participants: string[];
  participantNames: Record<string, string>;
  messages: Message[];
  createdAt: string;
}

export interface Payment {
  id: string;
  clientId: string;
  clientName: string;
  workerId: string;
  workerName: string;
  jobId: string;
  amount: number;
  status: PaymentStatus;
  paymentDate?: string;
  transactionId?: string;
  createdAt: string;
}

export interface Agreement {
  id: string;
  jobId: string;
  workerId: string;
  workerName: string;
  clientId: string;
  clientName: string;
  workType: string;
  salary: number;
  workTiming: string;
  startDate: string;
  endDate?: string;
  terms: string;
  workerSigned: boolean;
  workerSignedAt?: string;
  clientSigned: boolean;
  clientSignedAt?: string;
  status: AgreementStatus;
  createdAt: string;
}

export interface Notification {
  id: string;
  userId: string;
  type: NotificationType;
  title: string;
  message: string;
  link?: string;
  status: NotificationStatus;
  createdAt: string;
}

export interface MovementRecord {
  id: string;
  workerId: string;
  workerName: string;
  origin: string;
  destination: string;
  departureDate: string;
  arrivalDate?: string;
  status: 'planned' | 'in_transit' | 'arrived' | 'cancelled';
  notes?: string;
  createdAt: string;
}

export interface Complaint {
  id: string;
  complainantId: string;
  complainantName: string;
  respondentId: string;
  respondentName: string;
  type: 'worker_complaint' | 'client_complaint';
  description: string;
  status: 'pending' | 'investigating' | 'resolved' | 'dismissed';
  resolution?: string;
  createdAt: string;
  resolvedAt?: string;
}

export interface Analytics {
  totalWorkers: number;
  activeWorkers: number;
  totalClients: number;
  activeClients: number;
  totalJobs: number;
  openJobs: number;
  totalPlacements: number;
  monthlyRevenue: number;
  pendingVerifications: number;
  totalAgreements: number;
  activeAgreements: number;
  totalComplaints: number;
}

export const SKILLS = [
  'Maid',
  'Cook',
  'Babysitter',
  'Driver',
  'Cleaner',
  'Security',
  'Elderly Care',
  'Pet Care',
] as const;

export const DELHI_AREAS = [
  'East Delhi',
  'West Delhi',
  'North Delhi',
  'South Delhi',
  'Central Delhi',
  'New Delhi',
  'Noida',
  'Gurgaon',
  'Faridabad',
  'Ghaziabad',
] as const;

export const HOUSEHOLD_SIZES = [
  '1 BHK',
  '2 BHK',
  '3 BHK',
  '4+ BHK',
  'Villa',
  'Office Space',
] as const;

export const WORK_TIMINGS = [
  'Full Time (Morning)',
  'Full Time (Evening)',
  'Part Time (Morning)',
  'Part Time (Evening)',
  'Hourly',
  'Live-in',
] as const;
