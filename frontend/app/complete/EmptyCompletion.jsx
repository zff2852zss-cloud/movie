import Link from "next/link";

export default function EmptyCompletion() {
  return (
    <main className="min-h-[100dvh] bg-zinc-950 px-4 py-10 text-zinc-50">
      <section className="mx-auto flex min-h-[calc(100dvh-5rem)] max-w-3xl flex-col justify-center">
        <div className="rounded-[1.75rem] border border-white/10 bg-zinc-900/85 p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] md:p-8">
          <p className="text-xs font-semibold tracking-[0.24em] text-rose-200/80">
            PURCHASE
          </p>
          <h1 className="mt-4 text-3xl font-semibold tracking-tight md:text-5xl">
            購入情報を確認できません
          </h1>
          <p className="mt-4 max-w-[58ch] text-sm leading-7 text-zinc-400">
            座席選択から購入へ進んだ場合に、この画面で注文内容を表示します。
          </p>
          <Link
            href="/seats"
            className="mt-8 inline-flex rounded-2xl bg-rose-300 px-5 py-4 text-sm font-bold text-zinc-950 transition duration-200 hover:-translate-y-[1px] hover:bg-rose-200 active:translate-y-[1px]"
          >
            座席選択へ戻る
          </Link>
        </div>
      </section>
    </main>
  );
}
