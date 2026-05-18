import Link from "next/link";

export default function CompletionActions() {
  return (
    <nav className="grid gap-3 sm:grid-cols-2" aria-label="購入完了後の操作">
      <Link
        href="/history"
        className="rounded-2xl bg-rose-300 px-5 py-4 text-center text-sm font-bold text-zinc-950 transition duration-200 hover:-translate-y-[1px] hover:bg-rose-200 active:translate-y-[1px]"
      >
        購入履歴へ
      </Link>
      <Link
        href="/"
        className="rounded-2xl border border-white/10 px-5 py-4 text-center text-sm font-semibold text-zinc-100 transition duration-200 hover:-translate-y-[1px] hover:bg-white/10 active:translate-y-[1px]"
      >
        トップページへ
      </Link>
    </nav>
  );
}
