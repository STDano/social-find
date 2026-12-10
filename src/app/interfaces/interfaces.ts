export interface SocialMediaInterface {
  getProfile(handle: string): Promise<any>;
  getProfiles(dids: string[]): Promise<any>;
  getPosts(handle: string): Promise<any[]>;
}

export type CaseProcessingStatus = 'pending' | 'processing' | 'completed' | 'failed';

export interface MissingPersonCaseData {
  handle: string;
  name: string;
  lastLocated: string;
  dateLastSeen: string;
  status: 'open' | 'closed';
  createdAt: number;

  processingStatus?: CaseProcessingStatus;
  mentions?: Mention[];
  images?: Image[];
  aiResult?: string;
  processingError?: string;
}

export type CreateCaseInput = Omit<MissingPersonCaseData, 'processingStatus' | 'mentions' | 'images' | 'aiResult' | 'processingError'>;

export interface MissingPersonCase extends MissingPersonCaseData {
  id: string;
}

export interface Mention {
  did: string;
  postUri: string;
  createdAt: string;
}

export interface Image {
  imageUrl: string;
  postUri: string;
  createdAt: string;
  alt: string;
}

export interface AIResult {
  subject: SubjectSummary;
  activitySummary: ActivitySummary;
  interactionSummaries: InteractionSummary[];
  observedInteractions: ObservedInteraction[];
  dataLimitations: string[];
  overallSummary: string;
}
