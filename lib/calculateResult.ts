import { Answer, Point } from '../types';
import { questions } from '../data/questions';

// 採点ロジック
// 回答に基づいて各タイプのポイントを計算し、最も高いタイプを返す
export function calculateResult(answers: Answer[]): string {
  // 各タイプのポイントを初期化
  const TYPE_ORDER = [
    'riaju',
    'challenger',
    'creator',
    'kaigai',
    'kakumeika',
    'kyoyo',
    'yutosei',
    'jiyujin',
    'gariben',
  ];
  const scores: { [key: string]: number } = {};
  TYPE_ORDER.forEach((type) => {
    scores[type] = 0;
  });

  // 各回答を処理
  answers.forEach((answer) => {
    // 該当質問を取得
    const question = questions.find((q) => q.id === answer.questionId);
    if (!question) return;

    // 選択した選択肢を取得
    const selectedOption = question.options[answer.selectedOptionIndex];
    if (!selectedOption) return;

    // ポイントを加算
    selectedOption.points.forEach((point: Point) => {
      scores[point.type] += point.score;
    });
  });

  // 最も高いスコアのタイプを見つける
  let maxScore = -Infinity;
  let resultType = TYPE_ORDER[0];

  for (const type of TYPE_ORDER) {
    const score = scores[type];
    if (score > maxScore) {
      maxScore = score;
      resultType = type;
    }
  }

  return resultType;
}