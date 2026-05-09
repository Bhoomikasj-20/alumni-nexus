"use client";

import { useCallback, useEffect, useState } from "react";
import type { AppData } from "@/types";
import {
  INDUSTRY_DATA,
  MOCK_ALUMNI,
  MOCK_ALUMNI_GROWTH,
  MOCK_ENGAGEMENT,
  MOCK_EVENTS,
  MOCK_FUNDRAISERS,
  MOCK_JOBS,
  MOCK_KPI,
  MOCK_MESSAGES,
  MOCK_NOTIFICATIONS,
  MOCK_SESSIONS,
} from "@/lib/mockData";

const fallbackData: AppData = {
  alumni: MOCK_ALUMNI,
  events: MOCK_EVENTS,
  jobs: MOCK_JOBS,
  sessions: MOCK_SESSIONS,
  messages: MOCK_MESSAGES,
  notifications: MOCK_NOTIFICATIONS,
  fundraisers: MOCK_FUNDRAISERS,
  kpi: MOCK_KPI,
  engagement: MOCK_ENGAGEMENT,
  alumniGrowth: MOCK_ALUMNI_GROWTH,
  industryData: INDUSTRY_DATA,
  students: [],
};

export function useAppData() {
  const [data, setData] = useState<AppData>(fallbackData);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadData = useCallback(async () => {
    try {
      const response = await fetch("/api/data", { cache: "no-store" });
      if (!response.ok) throw new Error("Unable to load database data");
      const nextData = await response.json();
      setData(nextData);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to load database data");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void loadData();
  }, [loadData]);

  return { data, loading, error, refresh: loadData };
}
