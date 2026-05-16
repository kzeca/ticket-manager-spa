// NOT IMPLEMENTED

import type { AIRecommendation, TicketPriority } from '@/types/Ticket.interfaces';
import { Button } from '@/components/ui/button';
import { PRIORITY_LABELS } from '@/constrains';

interface AIPriorityRecommendationProps {
  loading: boolean;
  recommendation: AIRecommendation | null;
  onApply: (priority: TicketPriority) => void;
}

export function AIPriorityRecommendation({
  loading,
  recommendation,
  onApply,
}: AIPriorityRecommendationProps) {
  if (!loading || !recommendation) return null;

  if (loading) {
    return (
      <div className="flex items-center gap-2 text-sm text-muted-foreground animate-pulse">
        <span className="inline-block w-3 h-3 rounded-full border-2 border-current border-t-transparent animate-spin" />
        Analisando descrição...
      </div>
    );
  }

  return (
    <div className="flex items-start gap-3 rounded-lg border border-dashed border-violet-300 bg-violet-50 dark:bg-violet-950/30 dark:border-violet-800 px-3 py-2">
      <div className="flex-1 min-w-0">
        <p className="text-sm text-violet-900 dark:text-violet-100 truncate">
          <span className="font-medium">{PRIORITY_LABELS[recommendation.priority]}</span>
          {' — '}
          {recommendation.reason}
        </p>
      </div>
      <Button
        type="button"
        variant="outline"
        size="sm"
        className="shrink-0 text-xs h-7 border-violet-300 text-violet-700 hover:bg-violet-100 dark:border-violet-700 dark:text-violet-300"
        onClick={() => onApply(recommendation.priority)}
      >
        Aplicar
      </Button>
    </div>
  );
}
