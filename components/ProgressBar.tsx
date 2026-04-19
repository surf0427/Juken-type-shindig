import React from 'react';

// 進捗バーコンポーネント
interface ProgressBarProps {
  current: number; // 現在の質問番号（1始まり）
  total: number; // 総質問数
}

export default function ProgressBar({ current, total }: ProgressBarProps) {
  const progress = (current / total) * 100;

  return (
    <div className="mb-5">
      <div className="mb-2 flex items-center justify-between text-sm font-medium text-slate-600">
        <span>進捗</span>
        <span>{current}/{total}</span>
      </div>
      <div className="h-3 overflow-hidden rounded-full bg-slate-200">
        <div
          className="h-full rounded-full bg-gradient-to-r from-sky-500 via-cyan-500 to-blue-600 transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}