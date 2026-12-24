"use client";

import { useMemo, useState } from "react";
import { StopCard } from "@/components/cards";
import { EmptyState } from "@/components/empty-state";
import type { Stop } from "@/lib/types";

export function StopsDirectory({ stops }: { stops: Stop[] }) {
  const [query, setQuery] = useState("");
  const [state, setState] = useState("all");

  const states = useMemo(
    () =>
      [...new Set(stops.map((stop) => stop.state).filter((value): value is string => Boolean(value)))].sort(),
    [stops],
  );

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return stops.filter((stop) => {
      const matchesState = state === "all" || stop.state === state;
      const haystack = [stop.name, stop.city, stop.state, stop.notes, stop.street]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      const matchesQuery = !needle || haystack.includes(needle);
      return matchesState && matchesQuery;
    });
  }, [query, state, stops]);

  return (
    <div className="space-y-6">
      <div className="grid gap-3 rounded-[1.4rem] border border-line bg-paper p-4 sm:grid-cols-[1fr_180px]">
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search by name, city, or notes"
          className="h-12 rounded-xl border border-line bg-canvas px-4 outline-none ring-blue focus:ring-2"
        />
        <select
          value={state}
          onChange={(event) => setState(event.target.value)}
          className="h-12 rounded-xl border border-line bg-canvas px-4 outline-none ring-blue focus:ring-2"
        >
          <option value="all">All states</option>
          {states.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          title="No stops match that search"
          description="Try another city, state, or a shorter phrase from the notes."
        />
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((stop) => (
            <StopCard key={stop.id} stop={stop} />
          ))}
        </div>
      )}
    </div>
  );
}
