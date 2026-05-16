export type TicketStatus = 'open' | 'closed' | 'pending';
export type TicketPriority = 'low' | 'medium' | 'high' | 'critical';

export interface Ticket {
  id: string;
  title: string;
  description: string;
  status: TicketStatus;
  priority: TicketPriority;
  createdAt: string; // could be Date, but using string for easier storage and transmission
  updatedAt: string; // could be Date, but using string for easier storage and transmission
  assignedTo?: string;
  image?: string;
}

export interface TicketFormData {
  title: string;
  description: string;
  status: TicketStatus;
  priority: TicketPriority;
  assignedTo?: string;
  image?: string;
}

export interface TicketFiltersParams {
  search?: string;
  status?: TicketStatus | 'all';
  priority?: TicketPriority | 'all';
}

export interface AIRecommendation {
  priority: TicketPriority;
  reason: string;
  confidence: number;
}
