'use client';

import { Pencil, Trash2 } from 'lucide-react';
import { useState } from 'react';

import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

import type { Ticket, TicketFormData } from '@/types/Ticket.interfaces';
import { TicketFormDialog } from '../TicketFormDialog/TicketFormDialog';
import { TicketBadge } from '../TicketBadge/TicketBadge';

interface TicketCardProps {
  ticket: Ticket;
  onEdit: (id: string, data: TicketFormData) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}

export function TicketCard({ ticket, onEdit, onDelete }: TicketCardProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Card className="rounded-2xl transition-all hover:-translate-y-1 hover:shadow-lg">
        <CardHeader className="space-y-4">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <CardTitle className="line-clamp-2 text-lg">{ticket.title}</CardTitle>
              {ticket.assignedTo ? (
                <p className="mt-1 text-sm text-muted-foreground">
                  Responsável:{' '}
                  <span className="font-medium text-foreground">{ticket.assignedTo}</span>
                </p>
              ) : null}
            </div>
            <TicketBadge type={'status'} label={ticket.status} />
          </div>

          <TicketBadge type={'priority'} label={ticket.priority} />
        </CardHeader>

        <CardContent>
          <p className="line-clamp-4 text-sm text-muted-foreground">{ticket.description}</p>
        </CardContent>

        <CardFooter className="flex items-center justify-between gap-2">
          <Button variant="outline" className="flex-1" onClick={() => setOpen(true)}>
            <Pencil className="mr-2 h-4 w-4" />
            Editar
          </Button>

          <Button variant="destructive" className="flex-1" onClick={() => onDelete(ticket.id)}>
            <Trash2 className="mr-2 h-4 w-4" />
            Excluir
          </Button>
        </CardFooter>
      </Card>

      <TicketFormDialog
        open={open}
        onOpenChange={setOpen}
        initialData={ticket}
        onSubmit={data => onEdit(ticket.id, data)}
      />
    </>
  );
}
