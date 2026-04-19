'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { questions } from '../../data/questions';
import { calculateResult } from '../../lib/calculateResult';
import { Answer } from '../../types';
import ProgressBar from '../../components/ProgressBar';
import Question from '../../components/Question';

// クイズページ
export default function Quiz() {
  // 現在の質問インデックス（0始まり）
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  // 回答の配列
  const [answers, setAnswers] = useState<Answer[]>([]);
  // ルーター
  const router = useRouter();

  // 現在の質問を取得
  const currentQuestion = questions[currentQuestionIndex];

  // 回答選択時の処理
  const handleAnswer = (optionIndex: number) => {
    // 回答を追加
    const newAnswer: Answer = {
      questionId: currentQuestion.id,
      selectedOptionIndex: optionIndex,
    };
    const newAnswers = [...answers, newAnswer];
    setAnswers(newAnswers);

    // 次の質問へ
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      // 全ての質問が終わったら結果を計算して遷移
      const resultType = calculateResult(newAnswers);
      router.push(`/result/${resultType}`);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 px-4 py-8 sm:py-10">
      <div className="mx-auto w-full max-w-md space-y-5">
        <div className="rounded-[32px] bg-white p-5 shadow-[0_24px_80px_rgba(15,23,42,0.08)]">
          <div className="mb-4 flex items-center justify-between gap-3">
            <div className="rounded-full bg-sky-100 px-3 py-1 text-sm font-semibold text-sky-700">
              STEP {currentQuestionIndex + 1}/{questions.length}
            </div>
            <div className="text-sm font-medium text-slate-500">全15問</div>
          </div>
          <ProgressBar current={currentQuestionIndex + 1} total={questions.length} />
          <Question question={currentQuestion} onAnswer={handleAnswer} />
        </div>
      </div>
    </div>
  );
}