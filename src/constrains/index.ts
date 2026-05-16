import { TicketFiltersParams, TicketFormData, TicketPriority } from '@/types/Ticket.interfaces';

export const PRIORITY_LABELS: Record<TicketPriority, string> = {
  low: 'Baixa',
  medium: 'Média',
  high: 'Alta',
  critical: 'Crítica',
};

export const STATUS_LABELS: Record<string, string> = {
  open: 'Aberto',
  pending: 'Em andamento',
  closed: 'Resolvido',
};

export const INITIAL_FILTERS: TicketFiltersParams = {
  search: '',
  status: 'all',
  priority: 'all',
};

export const INITIAL_FORM: TicketFormData = {
  title: '',
  description: '',
  status: 'open',
  priority: 'medium',
  assignedTo: '',
  image: '',
};
