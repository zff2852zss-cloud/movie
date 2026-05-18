import Link from "next/link";

export default function HistoryPage() {
  return (
    <main className="min-h-[100dvh] bg-zinc-950 px-4 py-10 text-zinc-50">
      <section className="mx-auto flex min-h-[calc(100dvh-5rem)] max-w-3xl flex-col justify-center">
        <div className="rounded-[1.75rem] border border-white/10 bg-zinc-900/85 p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] md:p-8">
          <p className="text-xs font-semibold tracking-[0.24em] text-rose-200/80">
            PURCHASE HISTORY
          </p>
          <h1 className="mt-4 text-3xl font-semibold tracking-tight md:text-5xl">
            購入履歴
          </h1>
          <p className="mt-4 max-w-[58ch] text-sm leading-7 text-zinc-400">
            購入履歴の一覧表示は次の実装対象です。購入完了画面からの導線確認用にページを用意しています。
          </p>
          <Link
            href="/"
            className="mt-8 inline-flex rounded-2xl bg-rose-300 px-5 py-4 text-sm font-bold text-zinc-950 transition duration-200 hover:-translate-y-[1px] hover:bg-rose-200 active:translate-y-[1px]"
          >
            トップページへ
          </Link>
        </div>
      </section>
    </main>
  );
}
