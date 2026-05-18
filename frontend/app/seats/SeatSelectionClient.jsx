"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  countAvailableSeats,
  createSeatMap,
  findScreening,
  movieDetail,
  screenings,
  toggleSeatSelection,
  validateSeatSelection,
} from "@/lib/seatSelection.mjs";
import MovieSummary from "./MovieSummary";
import OrderPanel from "./OrderPanel";
import SeatMap from "./SeatMap";

export default function SeatSelectionClient() {
  const router = useRouter();
  const [screeningId, setScreeningId] = useState(screenings[0].id);
  const [selectedSeatIds, setSelectedSeatIds] = useState([]);
  const [error, setError] = useState("");

  const seatRows = useMemo(() => createSeatMap(screeningId), [screeningId]);
  const selectedScreening = findScreening(screeningId) ?? screenings[0];
  const availableSeats = useMemo(
    () => countAvailableSeats(screeningId),
    [screeningId],
  );

  function handleScreeningChange(nextScreeningId) {
    setScreeningId(nextScreeningId);
    setSelectedSeatIds([]);
    setError("");
  }

  function handleSeatClick(seat) {
    const nextSeatIds = toggleSeatSelection(selectedSeatIds, seat);
    setSelectedSeatIds(nextSeatIds);
    if (nextSeatIds.length > 0) {
      setError("");
    }
  }

  function handleProceed() {
    const validation = validateSeatSelection(selectedSeatIds);

    if (!validation.ok) {
      setError(validation.message);
      return;
    }

    const draft = {
      movieId: movieDetail.id,
      screeningId: selectedScreening.id,
      screeningTime: selectedScreening.label,
      screenName: selectedScreening.screenName,
      seatIds: selectedSeatIds,
      ticketCount: selectedSeatIds.length,
      totalPrice: selectedScreening.price * selectedSeatIds.length,
    };

    window.sessionStorage.setItem("movieReservationDraft", JSON.stringify(draft));
    router.push("/confirm");
  }

  return (
    <main className="min-h-[100dvh] bg-zinc-950 text-zinc-50">
      <div className="mx-auto grid w-full max-w-[1400px] gap-6 px-4 py-5 md:grid-cols-[minmax(0,1fr)_360px] md:px-8 md:py-8 xl:grid-cols-[minmax(0,1fr)_420px]">
        <section className="overflow-hidden rounded-[1.75rem] border border-white/10 bg-zinc-900/80 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
          <MovieSummary
            availableSeats={availableSeats}
            selectedScreening={selectedScreening}
          />
          <SeatMap
            onSeatClick={handleSeatClick}
            seatRows={seatRows}
            selectedSeatIds={selectedSeatIds}
            selectedScreening={selectedScreening}
          />
        </section>

        <OrderPanel
          error={error}
          onProceed={handleProceed}
          onScreeningChange={handleScreeningChange}
          screeningId={screeningId}
          selectedScreening={selectedScreening}
          selectedSeatIds={selectedSeatIds}
        />
      </div>
    </main>
  );
}
