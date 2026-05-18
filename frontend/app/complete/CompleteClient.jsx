"use client";

import { useMemo, useSyncExternalStore } from "react";
import CompletionActions from "./CompletionActions";
import CompletionHeader from "./CompletionHeader";
import EmptyCompletion from "./EmptyCompletion";
import PurchaseSummary from "./PurchaseSummary";

const completedStorageKey = "movieCompletedPurchase";

export default function CompleteClient() {
  const rawDetails = useSessionStorageValue(completedStorageKey);
  const details = useMemo(() => parseJson(rawDetails), [rawDetails]);

  if (!details) {
    return <EmptyCompletion />;
  }

  return (
    <main className="min-h-[100dvh] bg-zinc-950 text-zinc-50">
      <div className="mx-auto grid w-full max-w-[1400px] gap-6 px-4 py-6 md:grid-cols-[minmax(0,0.9fr)_minmax(420px,1.1fr)] md:px-8 md:py-8">
        <div className="space-y-6">
          <CompletionHeader details={details} />
          <CompletionActions />
        </div>
        <PurchaseSummary details={details} />
      </div>
    </main>
  );
}

function useSessionStorageValue(key) {
  return useSyncExternalStore(
    () => () => {},
    () => window.sessionStorage.getItem(key),
    () => null,
  );
}

function parseJson(value) {
  if (!value) {
    return null;
  }

  try {
    return JSON.parse(value);
  } catch {
    return null;
  }
}
