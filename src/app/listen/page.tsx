"use client";

import { useState, useEffect } from "react";
import { allItems } from "@/data/content";
import { loadReviewData } from "@/lib/review/persistence";
import { getListeningPool, buildListeningSession } from "@/lib/listening/session";
import ListeningSession from "@/components/ListeningSession";
import type { ReviewItem } from "@/lib/types";

export default function ListenPage() {
  const [sessionItems, setSessionItems] = useState<ReviewItem[] | null>(null);

  useEffect(() => {
    const data = loadReviewData();
    const pool = getListeningPool(allItems, data.schedules);
    const session = buildListeningSession(pool);
    setSessionItems(session);
  }, []);

  // Loading — consistent background while computing
  if (sessionItems === null) {
    return <div className="min-h-screen bg-stone-50" />;
  }

  return <ListeningSession items={sessionItems} />;
}
