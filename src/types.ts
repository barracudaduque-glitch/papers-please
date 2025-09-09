export interface Document {
  id: string;
  type: 'pasaporte' | 'permiso-entrada' | 'visa-trabajo' | 'certificado-vacunacion' | 'permiso-trabajo';
  data: {
    name: string;
    nationality: string;
    documentNumber: string;
    issueDate: string;
    expiryDate: string;
    purpose?: string;
    employer?: string;
    birthDate: string;
    gender: string;
    issuingCity?: string;
    height?: string;
    weight?: string;
  };
  isValid: boolean;
  errors: string[];
  discrepancies: Discrepancy[];
}

export interface Discrepancy {
  id: string;
  type: 'name_mismatch' | 'date_expired' | 'missing_document' | 'invalid_purpose' | 'wrong_nationality' | 'invalid_seal';
  description: string;
  documentIds: string[];
  severity: 'minor' | 'major';
}

export interface Applicant {
  id: string;
  name: string;
  nationality: string;
  documents: Document[];
  expectedDecision: 'aprobar' | 'denegar';
  reason?: string;
  responses: { [key: string]: string };
  hasBeenQuestioned: boolean;
  mood: 'calm' | 'nervous' | 'angry' | 'suspicious';
  backstory: string;
  profileImage: string;
}

export interface GameRule {
  id: string;
  description: string;
  dayIntroduced: number;
  validator: (documents: Document[], applicant: Applicant) => { isValid: boolean; errors: string[]; discrepancies: Discrepancy[] };
  isActive: boolean;
}

export interface GameState {
  score: number;
  day: number;
  currentApplicant: Applicant | null;
  rules: GameRule[];
  isGameOver: boolean;
  processedCount: number;
  dailyQuota: number;
  timeRemaining: number;
  salary: number;
  penalties: number;
  citations: Citation[];
  gameMode: 'inspection' | 'interrogation' | 'decision';
  selectedDiscrepancies: Discrepancy[];
}

export interface Citation {
  id: string;
  day: number;
  reason: string;
  penalty: number;
  applicantName: string;
}

export interface InterrogationQuestion {
  id: string;
  text: string;
  expectedAnswer: string;
  discrepancyId?: string;
}