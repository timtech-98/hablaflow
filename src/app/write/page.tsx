"use client";

import { useState, useEffect } from "react";
import { allItems } from "@/data/content";
import { loadReviewData } from "@/lib/review/persistence";
import {
  getTypedProductionPool,
  buildTypedProductionSession,
} from "@/lib/typed-production/session";
import TypedProductionSession from "@/components/TypedProductionSession";
import type { ReviewItem } from "@/lib/types";

interface WriteState {
  items: ReviewItem[];
  hasIntroducedItems: boolean;
}

export default function WritePage() {
  const [state, setState] = useState<WriteState | null>(null);

  useEffect(() => {
    const now = Date.now();
    const data = loadReviewData();
    const pool = getTypedProductionPool(allItems, data.schedules);
    const items = buildTypedProductionSession(pool, data.schedules, now);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- localStorage is only readable after mount
    setState({ items, hasIntroducedItems: pool.length > 0 });
  }, []);

  // Loading — consistent background, no false content
  if (state === null) {
    return <div className="min-h-dvh bg-stone-50" />;
  }

  return (
    <TypedProductionSession
      items={state.items}
      hasIntroducedItems={state.hasIntroducedItems}
    />
  );
}
