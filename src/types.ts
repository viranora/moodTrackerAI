export interface AnalysisResult {
  sentiment: 'pozitif' | 'negatif' | 'nötr';
  summary: string;
  suggestion: string;
}

export interface Entry extends AnalysisResult {
  id: string;
  text: string;
  date: string;
}
