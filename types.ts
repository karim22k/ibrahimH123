
export type PartType = 'Prefix' | 'Root' | 'Combining Form' | 'Suffix';

export interface TermPart {
  part: string;
  type: PartType;
  meaning: string;
}

export interface TermExplanation {
  term: string;
  breakdown: TermPart[];
  overallMeaning: string;
}
