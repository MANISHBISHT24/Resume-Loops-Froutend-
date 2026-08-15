export interface DocumentSection {
  id: string;
  heading: string;
  bullets: string[];
}

export interface ResumeDocument {
  id: string;
  title: string;
  type: 'resume' | 'cv' | 'cover-letter';
  templateLabel: string;
  updatedAt: string;
  tags: string[];
  sections: DocumentSection[];
  jobTitle?: string;
  email?: string;
}

export interface Template {
  id: string;
  name: string;
  style: 'simple' | 'sidebar';
  accentColor: string;
}

export type PipelineStage = 'Saved' | 'Applied' | 'Interview' | 'Offer' | 'Rejected';

export interface Application {
  id: string;
  company: string;
  role: string;
  stage: PipelineStage;
  linkedDocumentId?: string;
  linkedDocumentTitle?: string;
  date: string;
}

export interface SharedLink {
  id: string;
  documentTitle: string;
  url: string;
  createdAt: string;
}
