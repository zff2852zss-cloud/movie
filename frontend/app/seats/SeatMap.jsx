const columns = [1, 2, 3, 4, 5, 6, 7];

export default function SeatMap({
  seatRows,
  selectedSeatIds,
  selectedScreening,
  onSeatClick,
}) {
  return (
    <div className="p-4 md:p-6">
      <SeatMapHeader selectedScreening={selectedScreening} />

      <div className="rounded-[1.25rem] border border-white/10 bg-zinc-950/70 p-4 md:p-6">
        <div className="mx-auto mb-9 h-10 max-w-3xl border-t-2 border-zinc-200 pt-3 text-center text-xs font-semibold tracking-[0.24em] text-teal-300">
          スクリーン
        </div>

        <div className="overflow-x-auto pb-2">
          <div className="mx-auto min-w-[620px] max-w-4xl">
            <div className="mb-3 grid grid-cols-[34px_repeat(7,minmax(48px,1fr))] gap-x-7 text-center font-mono text-[11px] text-teal-300">
              <span />
              {columns.map((column) => (
                <span key={column}>{column}</span>
              ))}
            </div>

            <div className="grid gap-y-3">
              {seatRows.map((row) => (
                <SeatRow
                  key={row.row}
                  row={row}
                  selectedSeatIds={selectedSeatIds}
                  onSeatClick={onSeatClick}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SeatMapHeader({ selectedScreening }) {
  return (
    <div className="mb-5 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
      <div>
        <h2 className="text-lg font-semibold tracking-tight">
          {selectedScreening.theaterName}
        </h2>
        <p className="mt-1 text-sm text-zinc-500">
          空席のみ複数選択できます。選択済みの座席は再度押すと解除されます。
        </p>
      </div>

      <div className="flex gap-4 text-xs text-zinc-400">
        <LegendChip label="利用可能" className="bg-zinc-100" />
        <LegendChip label="予約済み" className="bg-rose-300" />
        <LegendChip label="選択中" className="bg-teal-400" />
      </div>
    </div>
  );
}

function LegendChip({ label, className }) {
  return (
    <span className="inline-flex items-center gap-2">
      <span className={`h-3 w-5 rounded-sm ${className}`} />
      {label}
    </span>
  );
}

function SeatRow({ row, selectedSeatIds, onSeatClick }) {
  return (
    <div className="grid grid-cols-[34px_repeat(7,minmax(48px,1fr))] items-center gap-x-7">
      <span className="font-mono text-[11px] font-semibold text-teal-300">
        {row.row}
      </span>
      {row.seats.map((seat) => (
        <SeatButton
          key={seat.id}
          seat={seat}
          isSelected={selectedSeatIds.includes(seat.id)}
          onSeatClick={onSeatClick}
        />
      ))}
    </div>
  );
}

function SeatButton({ seat, isSelected, onSeatClick }) {
  const isReserved = seat.status === "reserved";

  return (
    <button
      type="button"
      disabled={isReserved}
      aria-pressed={isSelected}
      aria-label={`${seat.id} ${
        isReserved ? "予約済み" : isSelected ? "選択中" : "利用可能"
      }`}
      onClick={() => onSeatClick(seat)}
      className={[
        "h-8 rounded-sm border text-[0px] transition duration-200",
        "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-300",
        isReserved
          ? "cursor-not-allowed border-rose-200/30 bg-rose-300 opacity-80"
          : isSelected
            ? "border-teal-200 bg-teal-400 shadow-[0_10px_24px_-14px_rgba(45,212,191,0.9)]"
            : "border-zinc-300/30 bg-zinc-100 hover:-translate-y-[1px] hover:bg-white active:translate-y-[1px]",
      ].join(" ")}
    >
      {seat.id}
    </button>
  );
}
