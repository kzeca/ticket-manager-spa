import type { Ticket, TicketFormData } from '@/types/Ticket.interfaces';
import { TicketCard } from '../TicketCard/TicketCard';

interface TicketListProps {
  tickets: Ticket[];
  onEdit: (id: string, data: TicketFormData) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}

export function TicketList({ tickets, onEdit, onDelete }: TicketListProps) {
  return (
    <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      {tickets.map(ticket => (
        <li key={ticket.id}>
          <TicketCard ticket={ticket} onEdit={onEdit} onDelete={onDelete} />
        </li>
      ))}
    </ul>
  );
}
