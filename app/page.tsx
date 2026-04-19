import Link from 'next/link';

// トップページ
export default function Home() {
  return (
    <div className="min-h-screen bg-slate-100 px-4 py-10 sm:py-16">
      <div className="mx-auto max-w-md space-y-6">
        <section className="rounded-[32px] bg-white p-6 shadow-[0_24px_80px_rgba(15,23,42,0.08)]">
          <div className="inline-flex items-center rounded-full bg-sky-100 px-3 py-1 text-sm font-semibold text-sky-700 mb-4">
            高校生向け診断
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 mb-4">
            受験タイプ診断
          </h1>
          <p className="text-slate-600 leading-relaxed mb-6">
            15問の質問で、あなたに合った受験スタイルを診断。今の志望校選びや勉強の進め方のヒントにしてください。
          </p>
          <Link
            href="/quiz"
            className="flex items-center justify-center rounded-2xl bg-sky-600 px-5 py-4 text-base font-semibold text-white shadow-sm transition hover:bg-sky-700"
          >
            診断を始める
          </Link>
        </section>

        <section className="rounded-[32px] bg-white p-5 shadow-sm border border-slate-200">
          <h2 className="text-xl font-semibold text-slate-900 mb-4">こんな人におすすめ</h2>
          <ul className="space-y-3 text-sm leading-6 text-slate-600">
            <li>・自分の受験タイプを知りたい</li>
            <li>・勉強法や志望校の方向性を整理したい</li>
            <li>・スマホでサクッと診断したい</li>
          </ul>
        </section>
      </div>
    </div>
  );
}
