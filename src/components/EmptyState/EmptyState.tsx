import { Inbox } from 'lucide-react';

export function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed bg-background py-20 text-center">
      <Inbox className="mb-4 h-12 w-12 text-muted-foreground" />

      <h2 className="text-xl font-semibold">Nenhum ticket encontrado</h2>

      <p className="mt-2 text-sm text-muted-foreground">
        Tente ajustar os filtros ou criar um novo ticket.
      </p>
    </div>
  );
}
