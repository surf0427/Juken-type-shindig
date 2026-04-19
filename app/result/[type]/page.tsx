import { results } from '../../../data/results';
import Result from '../../../components/Result';

// 結果ページ
interface ResultPageProps {
  params: Promise<{
    type: string;
  }>;
}

export default async function ResultPage({ params }: ResultPageProps) {
  // paramsはPromiseなので解決
  const resolvedParams = await params;

  // タイプから結果を取得
  const result = results.find((r) => r.type === resolvedParams.type);

  // 結果が見つからない場合
  if (!result) {
    return (
      <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
        <div className="rounded-[28px] bg-white p-6 text-center shadow-sm">
          <h1 className="text-2xl font-bold mb-4">エラー</h1>
          <p className="text-slate-600">診断結果が見つかりません。</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 px-4 py-8 sm:py-10">
      <div className="mx-auto w-full max-w-3xl">
        <Result result={result} />
      </div>
    </div>
  );
}