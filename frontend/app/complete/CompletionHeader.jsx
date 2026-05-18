export default function CompletionHeader({ details }) {
  return (
    <section className="rounded-[1.75rem] border border-white/10 bg-zinc-900/85 p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] md:p-8">
      <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
        <div>
          <p className="text-xs font-semibold tracking-[0.24em] text-rose-200/80">
            PURCHASE COMPLETE
          </p>
          <h1 className="mt-4 max-w-[12ch] text-4xl font-semibold leading-none tracking-tight md:text-6xl">
            {details.completeTitle}
          </h1>
          <p className="mt-5 max-w-[58ch] text-sm leading-7 text-zinc-300">
            {details.completeMessage}
          </p>
          <p className="mt-2 max-w-[58ch] text-sm leading-7 text-zinc-500">
            {details.mailGuide}
          </p>
        </div>

        <div
          aria-label="完了アイコン"
          className="grid h-20 w-20 shrink-0 place-items-center rounded-full border border-teal-200/40 bg-teal-300/10 text-teal-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]"
        >
          <svg
            aria-hidden="true"
            className="h-10 w-10"
            fill="none"
            viewBox="0 0 48 48"
          >
            <path
              d="M13 24.8 20.2 32 36 16"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="3.5"
            />
          </svg>
        </div>
      </div>

      <dl className="mt-8 grid gap-4 border-t border-white/10 pt-6 sm:grid-cols-2">
        <HeaderMetric label="注文番号" value={details.orderNum} />
        <HeaderMetric label="購入日時" value={details.purchaseDatetime} />
      </dl>
    </section>
  );
}

function HeaderMetric({ label, value }) {
  return (
    <div>
      <dt className="text-xs text-zinc-500">{label}</dt>
      <dd className="mt-1 font-mono text-lg font-semibold text-zinc-50">
        {value}
      </dd>
    </div>
  );
}
