/** Shared content types used by more than one feature. Feature-only types live in the feature folder. */

/** A citation shown under any public statistic or legal claim (PRD FR-M2). */
export interface SourceRef {
  /** Publisher or document, e.g. "DGFASLI, Ministry of Labour & Employment". */
  label: string
  url?: string
  /** Year or date of the figure, e.g. "2023". */
  year?: string
}

export interface FaqItem {
  id: string
  question: string
  /** Plain text. Paragraphs separated by blank lines. */
  answer: string
}

/** Why someone is getting in touch; drives the pre-filled email subject and body. */
export type EnquiryIntent = 'quote' | 'partner' | 'sales' | 'investor' | 'general'
