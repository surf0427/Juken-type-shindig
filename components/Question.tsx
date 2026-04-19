import React from 'react';
import { Question as QuestionType } from '../types';

// 質問コンポーネント
interface QuestionProps {
  question: QuestionType;
  onAnswer: (optionIndex: number) => void; // 回答選択時のコールバック
}

export default function Question({ question, onAnswer }: QuestionProps) {
  return (
    <div className="rounded-[28px] bg-slate-50 p-5">
      <div className="mb-5 text-center">
        <h2 className="text-xl font-semibold text-slate-900 leading-snug">
          {question.text}
        </h2>
      </div>

      <div className="space-y-4">
        {question.options.map((option, index) => (
          <button
            key={index}
            onClick={() => onAnswer(index)}
            className="w-full rounded-3xl border border-slate-200 bg-white px-5 py-4 text-left text-sm font-medium text-slate-900 shadow-sm transition hover:border-sky-300 hover:bg-slate-50 active:bg-slate-100"
          >
            {option.text}
          </button>
        ))}
      </div>
    </div>
  );
}