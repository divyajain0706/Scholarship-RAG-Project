/**
 * Shared frontend types. Align these with the real backend response schemas
 * before connecting the RAG API. These types do not imply that endpoints exist.
 */

export type EducationLevel = "UG" | "PG" | "PhD" | "Research";
export type SocialCategory = "SC" | "ST" | "OBC" | "EWS" | "General";

export interface StudentProfile {
  state: string;
  category: SocialCategory | "";
  annualFamilyIncome: number | "";
  educationLevel: EducationLevel | "";
  course: string;
}

export interface SchemeCitation {
  documentName: string;
  pageNumber?: number;
  sectionTitle?: string;
  excerpt?: string;
  sourceUrl?: string;
}

export interface Scheme {
  id: string;
  name: string;
  provider: string;
  summary: string;
  benefit: string;
  deadline?: string;
  categories: SocialCategory[];
  educationLevels: EducationLevel[];
  incomeLimit?: number;
  officialUrl?: string;
  matchScore?: number;
  citations?: SchemeCitation[];
}

export interface AssistantMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  citations?: SchemeCitation[];
}
