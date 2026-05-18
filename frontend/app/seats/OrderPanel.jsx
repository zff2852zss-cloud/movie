import { countAvailableSeats, screenings } from "@/lib/seatSelection.mjs";
import { formatPrice } from "./formatters";

export default function OrderPanel({
  error,
  onProceed,
  onScreeningChange,
  screeningId,
  selectedScreening,
  selectedSeatIds,
}) {
  const ticketCount = selectedSeatIds.length;
  const totalPrice = selectedScreening.price * ticketCount;

  return (
    <aside className="md:sticky md:top-8 md:h-fit">
      <div className="rounded-[1.75rem] border border-white/10 bg-zinc-900/85 p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] md:p-6">
        <PanelTitle selectedScreening={selectedScreening} />
        <ScreeningList
          screeningId={screeningId}
          onScreeningChange={onScreeningChange}
        />
        <OrderDetails
          selectedSeatIds={selectedSeatIds}
          ticketCount={ticketCount}
          totalPrice={totalPrice}
        />

        <p
          aria-live="polite"
          className={`mt-4 min-h-5 text-sm ${
            error ? "text-rose-200" : "text-zinc-500"
          }`}
        >
          {error || "座席を選ぶと購入手続きへ進めます。"}
        </p>

        <button
          type="button"
          onClick={onProceed}
          className="mt-4 w-full rounded-2xl bg-rose-300 px-5 py-4 text-sm font-bold text-zinc-950 transition duration-200 hover:-translate-y-[1px] hover:bg-rose-200 active:translate-y-[1px]"
        >
          購入へ進む
        </button>
      </div>
    </aside>
  );
}

function PanelTitle({ selectedScreening }) {
  return (
    <div className="flex items-start justify-between gap-4">
      <div>
        <p className="text-xs font-semibold tracking-[0.22em] text-rose-200/80">
          ORDER
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight">予約内容</h2>
      </div>
      <span className="rounded-full border border-white/10 px-3 py-1 font-mono text-xs text-zinc-400">
        {selectedScreening.dateLabel}
      </span>
    </div>
  );
}

function ScreeningList({ screeningId, onScreeningChange }) {
  return (
    <div className="mt-6 space-y-2">
      {screenings.map((screening) => (
        <ScreeningButton
          key={screening.id}
          isActive={screening.id === screeningId}
          onClick={() => onScreeningChange(screening.id)}
          screening={screening}
        />
      ))}
    </div>
  );
}

function ScreeningButton({ isActive, onClick, screening }) {
  return (
    <button
      type="button"
      aria-pressed={isActive}
      onClick={onClick}
      className={[
        "grid w-full grid-cols-[1fr_auto] items-center gap-3 rounded-2xl border p-4 text-left transition duration-200 active:translate-y-[1px]",
        isActive
          ? "border-teal-300/60 bg-teal-300/10"
          : "border-white/10 bg-zinc-950/30 hover:border-white/20 hover:bg-zinc-800/70",
      ].join(" ")}
    >
      <span>
        <span className="block font-mono text-xl font-semibold">
          {screening.label}
        </span>
        <span className="mt-1 block text-xs text-zinc-500">
          {screening.screenName}
        </span>
      </span>
      <span className="font-mono text-sm text-zinc-300">
        {countAvailableSeats(screening.id)}席
      </span>
    </button>
  );
}

function OrderDetails({ selectedSeatIds, ticketCount, totalPrice }) {
  return (
    <div className="mt-6 divide-y divide-white/10 border-y border-white/10">
      <DetailRow
        label="選択座席"
        value={selectedSeatIds.length > 0 ? selectedSeatIds.join(", ") : "--"}
      />
      <DetailRow label="チケット" value={`一般 ${ticketCount}枚`} />
      <DetailRow label="合計" value={formatPrice(totalPrice)} large />
    </div>
  );
}

function DetailRow({ label, value, large = false }) {
  return (
    <div className="flex items-center justify-between gap-4 py-4">
      <span className="text-sm text-zinc-500">{label}</span>
      <span
        className={`text-right font-semibold ${
          large ? "font-mono text-xl" : "font-mono text-lg"
        }`}
      >
        {value}
      </span>
    </div>
  );
}
