import { formatPrice } from "../seats/formatters";

export default function PurchaseSummary({ details }) {
  return (
    <section className="overflow-hidden rounded-[1.75rem] border border-white/10 bg-zinc-900/80 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
      <div className="grid gap-5 border-b border-white/10 p-5 md:grid-cols-[150px_minmax(0,1fr)] md:p-6">
        <Poster title={details.posterLabel} />
        <div className="flex flex-col justify-between gap-6">
          <div>
            <p className="text-xs font-semibold tracking-[0.22em] text-rose-200/80">
              TICKET
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight">
              {details.movieTitle}
            </h2>
            <p className="mt-3 text-sm text-zinc-500">
              入場時にこの内容を確認できるよう、購入履歴にも保存されます。
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <MiniMetric label="上映日時" value={details.screeningDatetime} />
            <MiniMetric label="スクリーン" value={details.screenName} />
            <MiniMetric label="座席" value={details.seatNum} />
          </div>
        </div>
      </div>

      <dl className="grid gap-x-8 px-5 py-2 md:grid-cols-2 md:px-6">
        <DetailRow label="上映館" value={details.theaterName} />
        <DetailRow label="枚数" value={`${details.ticketNum}枚`} />
        <DetailRow label="合計金額" value={`${formatPrice(details.totalPrice)}（税込）`} />
        <DetailRow label="支払い方法" value={details.payMethod} />
        <DetailRow label="決済番号" value={details.payNum} wide />
      </dl>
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

function MiniMetric({ label, value }) {
  return (
    <div className="border-t border-white/10 pt-3">
      <p className="text-xs text-zinc-500">{label}</p>
      <p className="mt-1 font-semibold text-zinc-100">{value}</p>
    </div>
  );
}

function DetailRow({ label, value, wide = false }) {
  return (
    <div
      className={`flex items-center justify-between gap-4 border-t border-white/10 py-4 ${
        wide ? "md:col-span-2" : ""
      }`}
    >
      <dt className="text-sm text-zinc-500">{label}</dt>
      <dd className="text-right font-semibold text-zinc-100">{value}</dd>
    </div>
  );
}
