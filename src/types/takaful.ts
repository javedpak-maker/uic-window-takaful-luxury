export type ProductIconKey =
  | 'motor'
  | 'health'
  | 'travel'
  | 'property'
  | 'marine'
  | 'engineering';

export interface CoverageRow {
  benefit: string;
  standard: string;
  premier: string;
  notes?: string;
}

export interface ProductFAQ {
  question: string;
  answer: string;
}

export interface TakafulProduct {
  id: number;
  slug: string;
  title: string;
  arabicTitle: string;
  subtitle: string;
  category: 'Personal' | 'Family' | 'Pilgrimage & Global' | 'Commercial' | 'Corporate';
  featured?: boolean;
  icon: ProductIconKey;
  shortDescription: string;
  heroSummary: string;
  waqfPoolNote: string;
  startingContribution: string;
  highlights: string[];
  coverageMatrix: CoverageRow[];
  exclusions: string[];
  claimSteps: string[];
  faqs: ProductFAQ[];
}

export interface ShariahScholar {
  name: string;
  arabicName: string;
  role: string;
  credentials: string;
  bio: string;
}

export interface ShariahCertificate {
  id: string;
  title: string;
  referenceNo: string;
  issuedDate: string;
  authority: string;
  summary: string;
  scope: string[];
  signatory: string;
}

export interface ShariahReport {
  id: string;
  year: string;
  title: string;
  type: 'Shariah Review Report' | 'Financial Statement' | 'Waqf Deed';
  fileSize: string;
  publishedAt: string;
}

export interface ClaimGuide {
  category: string;
  icon: ProductIconKey;
  turnaround: string;
  documents: string[];
}

export interface NetworkFacility {
  name: string;
  city: string;
  type: 'Panel Hospital' | 'Authorized Workshop' | 'Regional Branch';
  address: string;
  phone: string;
}

export interface WPPageContent {
  slug: string;
  title: string;
  arabicSubtitle: string;
  excerpt: string;
  sections: {
    heading: string;
    body: string;
  }[];
}
