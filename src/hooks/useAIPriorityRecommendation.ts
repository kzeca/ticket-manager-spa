// NOT USED

import { useCallback, useEffect, useRef, useState } from 'react';
import { AIService } from '../services/priorityInsightApi';
import type { AIRecommendation } from '../types/Ticket.interfaces';

const DEBOUNCE_MS = 900;
const MIN_DESCRIPTION_LENGTH = 20;

export function useAIPriorityRecommendation(description: string) {
  const [loading, setLoading] = useState(false);
  const [recommendation, setRecommendation] = useState<AIRecommendation | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const analyze = useCallback(async (text: string) => {
    abortRef.current?.abort();
    abortRef.current = new AbortController();

    setLoading(true);
    setRecommendation(null);

    try {
      const data = await AIService.analyzePriority(text);
      setRecommendation(data);
      setLoading(false);
    } catch (err: unknown) {
      if (err instanceof Error && err.name === 'AbortError') return;
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const trimmed = description.trim();

    if (trimmed.length < MIN_DESCRIPTION_LENGTH) {
      return;
    }

    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => analyze(trimmed), DEBOUNCE_MS);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [description, analyze]);

  // derive values for short descriptions instead of setting state inside an effect
  const trimmedDescription = description.trim();
  const effectiveLoading = trimmedDescription.length >= MIN_DESCRIPTION_LENGTH ? loading : false;
  const effectiveRecommendation =
    trimmedDescription.length >= MIN_DESCRIPTION_LENGTH ? recommendation : null;

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  return { loading: effectiveLoading, recommendation: effectiveRecommendation };
}
