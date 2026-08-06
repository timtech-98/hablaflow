"use client";

import { useState, useEffect } from "react";
import ReviewSession from "@/components/ReviewSession";
import { allItems } from "@/data/content";
import { stages } from "@/data/curriculum";
import { loadReviewData } from "@/lib/review/persistence";
import { buildReviewQueue } from "@/lib/review/queue";
import { getEligibleItems } from "@/lib/review/progression";
import type { ReviewItem } from "@/lib/types";

export default function ReviewPage() {
  const [queue, setQueue] = useState<ReviewItem[] | null>(null);

  useEffect(() => {
    const data = loadReviewData();
    const eligible = getEligibleItems(allItems, stages, data.schedules);
    const items = buildReviewQueue(eligible, data.schedules, Date.now());
    setQueue(items);
  }, []);

  // Not yet loaded — show consistent background to avoid flash.
  // localStorage is synchronous so this resolves on the first paint frame.
  if (queue === null) {
    return <div className="min-h-screen bg-stone-50" />;
  }

  return <ReviewSession items={queue} />;
}
