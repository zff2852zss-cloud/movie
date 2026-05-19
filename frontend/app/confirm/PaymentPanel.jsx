import Link from "next/link";
import { formatPrice } from "../seats/formatters";

export default function PaymentPanel({
  error,
  methods,
  onConfirm,
  onSelect,
  selectedMethodId,
  totalPrice,
}) {
  return (
    <aside className="rounded-[1.75rem] border border-white/10 bg-zinc-900/85 p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] md:p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold tracking-[0.22em] text-rose-200/80">
            PAYMENT
          </p>
          <h1 className="mt-2 text-2xl font-semibold tracking-tight">
            お支払い方法を選択
          </h1>
        </div>
        <p className="font-mono text-lg font-semibold">
          {formatPrice(totalPrice)}
        </p>
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        {methods.map((method) => (
          <PaymentMethodButton
            key={method.id}
            isSelected={method.id === selectedMethodId}
            method={method}
            onSelect={onSelect}
          />
        ))}
      </div>

      <p
        aria-live="polite"
        className={`mt-4 min-h-5 text-sm ${
          error ? "text-rose-200" : "text-zinc-500"
        }`}
      >
        {error || "決済前に購入内容と支払い方法を確認してください。"}
      </p>

      <button
        type="button"
        onClick={onConfirm}
        className="mt-4 w-full rounded-2xl bg-rose-300 px-5 py-4 text-sm font-bold text-zinc-950 transition duration-200 hover:-translate-y-[1px] hover:bg-rose-200 active:translate-y-[1px]"
      >
        確認
      </button>

      <Link
        href="/seats"
        className="mt-3 block w-full rounded-2xl border border-white/10 px-5 py-4 text-center text-sm font-semibold text-zinc-300 transition duration-200 hover:-translate-y-[1px] hover:bg-white/10 hover:text-zinc-50 active:translate-y-[1px]"
      >
        座席選択へ戻る
      </Link>
    </aside>
  );
}

function PaymentMethodButton({ isSelected, method, onSelect }) {
  return (
    <button
      type="button"
      aria-pressed={isSelected}
      onClick={() => onSelect(method.id)}
      className={[
        "min-h-24 rounded-2xl border p-4 text-left transition duration-200 active:translate-y-[1px]",
        isSelected
          ? "border-teal-300/60 bg-teal-300/10"
          : "border-white/10 bg-zinc-950/30 hover:border-white/20 hover:bg-zinc-800/70",
      ].join(" ")}
    >
      <span className="block text-sm font-semibold text-zinc-50">
        {method.label}
      </span>
      <span className="mt-2 block text-xs leading-5 text-zinc-500">
        {method.description}
      </span>
    </button>
  );
}
