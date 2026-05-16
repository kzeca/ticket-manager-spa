import { Badge } from '@/components/ui/badge';
import type { TicketPriority, TicketStatus } from '@/types/Ticket.interfaces';

interface TicketBadgeProps {
  type: 'priority' | 'status';
  label: TicketPriority | TicketStatus;
}

const priorityMap: Record<TicketPriority, { label: string; className: string }> = {
  low: {
    label: 'Baixa',
    className: 'bg-blue-100 text-blue-700',
  },
  medium: {
    label: 'Média',
    className: 'bg-orange-100 text-orange-700',
  },
  high: {
    label: 'Alta',
    className: 'bg-red-100 text-red-700',
  },
  critical: {
    label: 'Crítica',
    className: 'bg-red-500 text-white',
  },
};

const statusMap: Record<TicketStatus, { label: string; className: string }> = {
  open: {
    label: 'Aberto',
    className: 'bg-red-100 text-red-700',
  },
  pending: {
    label: 'Em andamento',
    className: 'bg-yellow-100 text-yellow-700',
  },
  closed: {
    label: 'Resolvido',
    className: 'bg-green-100 text-green-700',
  },
};

export function TicketBadge(props: TicketBadgeProps) {
  if (props.type === 'priority') {
    const label = props.label as TicketPriority;
    return <Badge className={priorityMap[label].className}>{priorityMap[label].label}</Badge>;
  } else if (props.type === 'status') {
    const label = props.label as TicketStatus;
    return <Badge className={statusMap[label].className}>{statusMap[label].label}</Badge>;
  }
  return null;
}
