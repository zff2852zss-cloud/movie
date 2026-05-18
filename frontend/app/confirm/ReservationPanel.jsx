import { formatPrice } from "../seats/formatters";

export default function ReservationPanel({ summary }) {
  return (
    <section className="rounded-[1.75rem] border border-white/10 bg-zinc-900/85 p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] md:p-6">
      <div className="grid gap-5 border-b border-white/10 pb-6 md:grid-cols-[150px_minmax(0,1fr)]">
        <Poster title={summary.posterLabel} />
        <dl className="grid content-start gap-4">
          <DetailRow label="作品名" value={summary.movieTitle} />
          <DetailRow label="上映館" value={summary.theaterName} />
          <DetailRow label="上映日時" value={summary.screeningDatetime} />
          <DetailRow label="スクリーン" value={summary.screenName} />
          <DetailRow label="座席" value={summary.seatNum} />
          <DetailRow label="枚数" value={`${summary.ticketNum}枚`} />
        </dl>
      </div>

      <div className="mt-6 flex items-end justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-zinc-100">合計金額</p>
          <p className="mt-1 text-xs text-zinc-500">税込</p>
        </div>
        <p className="font-mono text-3xl font-semibold tracking-tight">
          {formatPrice(summary.totalPrice)}
        </p>
      </div>
    </section>
  );
}

function Poster({ title }) {
  return (
    <div
      aria-label="ポスター画像"
      className="aspect-[3/4] rounded-2xl border border-rose-200/20 bg-[linear-gradient(145deg,#3b1217,#1f2937_48%,#e8b4b8)] p-4 shadow-[0_24px_60px_-34px_rgba(244,114,182,0.45)]"
    >
      <div className="flex h-full flex-col justify-end">
        <p className="text-[11px] font-semibold tracking-[0.18em] text-rose-100/80">
          MOVIE
        </p>
        <p className="mt-2 text-xl font-semibold leading-tight">{title}</p>
      </div>
    </div>
  );
}

function DetailRow({ label, value }) {
  return (
    <div className="grid grid-cols-[90px_minmax(0,1fr)] gap-4 border-b border-white/10 pb-3 last:border-b-0">
      <dt className="text-sm font-semibold text-zinc-300">{label}</dt>
      <dd className="min-w-0 text-sm text-zinc-100">{value}</dd>
    </div>
  );
}
