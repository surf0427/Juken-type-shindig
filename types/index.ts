// 型定義ファイル
// 質問の型
export interface Question {
  id: number;
  text: string;
  options: Option[];
}

// 選択肢の型
export interface Option {
  text: string;
  points: Point[];
}

// ポイントの型（各タイプへの加点）
export interface Point {
  type: string; // タイプ名（例: "type1"）
  score: number; // 加点（3 or 1）
}

// 結果の型（詳細情報を含む）
export interface Result {
  type: string;
  name: string;
  catchphrase: string;
  description: string;
  strategy: string;
  universities: string[];
  universityCharacter: string;
  reason: string;
  ngBehavior: string;
  ngExplanation: string;
  badExamples: string[];
  countermeasure: string;
}

// 回答の型（質問IDと選択した選択肢インデックス）
export interface Answer {
  questionId: number;
  selectedOptionIndex: number;
}