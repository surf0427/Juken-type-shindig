import React from 'react';
import { Result as ResultType } from '../types';

const typeStyles: Record<string, { badge: string; section: string }> = {
  riaju: { badge: 'bg-sky-100 text-sky-700', section: 'bg-sky-50 border-sky-100' },
  challenger: { badge: 'bg-indigo-100 text-indigo-700', section: 'bg-indigo-50 border-indigo-100' },
  creator: { badge: 'bg-violet-100 text-violet-700', section: 'bg-violet-50 border-violet-100' },
  kaigai: { badge: 'bg-teal-100 text-teal-700', section: 'bg-teal-50 border-teal-100' },
  kakumeika: { badge: 'bg-amber-100 text-amber-700', section: 'bg-amber-50 border-amber-100' },
  kyoyo: { badge: 'bg-emerald-100 text-emerald-700', section: 'bg-emerald-50 border-emerald-100' },
  yutosei: { badge: 'bg-blue-100 text-blue-700', section: 'bg-blue-50 border-blue-100' },
  jiyujin: { badge: 'bg-fuchsia-100 text-fuchsia-700', section: 'bg-fuchsia-50 border-fuchsia-100' },
  gariben: { badge: 'bg-slate-100 text-slate-700', section: 'bg-slate-50 border-slate-100' },
};

interface ResultProps {
  result: ResultType;
}

export default function Result({ result }: ResultProps) {
  const style = typeStyles[result.type] ?? typeStyles.yutosei;

  return (
    <div className="rounded-[32px] bg-white p-6 shadow-[0_24px_80px_rgba(15,23,42,0.08)]">
      <div className={`rounded-3xl border ${style.section} p-5 mb-6`}>
        <div className={`inline-flex rounded-full px-3 py-1 text-sm font-semibold ${style.badge} mb-4`}>
          受験タイプ診断
        </div>
        <h1 className="text-3xl font-bold text-slate-900 mb-2">{result.name}</h1>
        <p className="text-xl font-semibold text-slate-800">{result.catchphrase}</p>
      </div>

      <div className="grid gap-4">
        <section className="rounded-3xl bg-slate-50 p-5">
          <div className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">あなたのタイプ</div>
          <p className="text-slate-700 leading-relaxed whitespace-pre-wrap">{result.description}</p>
        </section>

        <section className="rounded-3xl bg-blue-50 p-5">
          <div className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-blue-700">戦略</div>
          <p className="text-slate-900 font-semibold leading-relaxed">{result.strategy}</p>
        </section>

        <section className="grid gap-4 lg:grid-cols-2">
          <div className="rounded-3xl bg-white border border-slate-200 p-5">
            <div className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">向いている大学</div>
            <ul className="space-y-2 text-slate-700">
              {result.universities.map((uni, idx) => (
                <li key={idx} className="text-base leading-6">{uni}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl bg-white border border-slate-200 p-5">
            <div className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">大学のキャラ</div>
            <p className="text-slate-700 leading-relaxed">{result.universityCharacter}</p>
          </div>
        </section>

        <section className="rounded-3xl bg-white border border-slate-200 p-5">
          <div className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">理由</div>
          <p className="text-slate-700 leading-relaxed">{result.reason}</p>
        </section>

        <section className="rounded-3xl bg-red-50 border border-red-100 p-5">
          <div className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-red-700">NG行動</div>
          <p className="text-red-900 font-semibold mb-3">{result.ngBehavior}</p>
          <p className="text-red-900 leading-relaxed">{result.ngExplanation}</p>
        </section>

        <section className="rounded-3xl bg-white border border-slate-200 p-5">
          <div className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">ダメな例</div>
          <ul className="space-y-2 text-slate-700">
            {result.badExamples.map((example, idx) => (
              <li key={idx} className="list-disc pl-4 leading-6">{example}</li>
            ))}
          </ul>
        </section>

        <section className="rounded-3xl bg-emerald-50 border border-emerald-100 p-5">
          <div className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-emerald-700">対策</div>
          <p className="text-emerald-900 font-semibold leading-relaxed">{result.countermeasure}</p>
        </section>
      </div>

      <div className="mt-8 text-center">
        <a
          href="/"
          className="inline-flex items-center justify-center rounded-3xl bg-sky-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-sky-700"
        >
          もう一度診断する
        </a>
      </div>
    </div>
  );
}
