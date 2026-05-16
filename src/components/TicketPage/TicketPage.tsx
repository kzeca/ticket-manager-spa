'use client';

import { Plus } from 'lucide-react';
import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

import { useTickets } from '@/hooks/useTickets';
import { TicketFilters } from '../TicketFilters/TicketFilters';
import { TicketFormDialog } from '../TicketFormDialog/TicketFormDialog';
import { TicketList } from '../TicketList/TicketList';
import { EmptyState } from '../EmptyState/EmptyState';

export function TicketPage() {
  const {
    tickets,
    loading,
    error,
    filters,
    stats,
    setFilters,
    createTicket,
    updateTicket,
    deleteTicket,
    refetch,
  } = useTickets();

  const [open, setOpen] = useState(false);

  return (
    <main className="min-h-screen bg-muted/30">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 p-4 md:p-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Ticket Manager</h1>

            <p className="text-muted-foreground">
              Gerencie tickets de suporte com filtros, prioridades e status.
            </p>
          </div>

          <Button onClick={() => setOpen(true)}>
            <Plus className="mr-2 h-4 w-4" />
            Novo ticket
          </Button>
        </div>

        <div className="grid gap-4 md:grid-cols-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Total</CardTitle>
            </CardHeader>

            <CardContent>
              <p className="text-3xl font-bold">{stats.total}</p>
            </CardContent>
          </Card>

          <Card className="transition-all duration-300 ease-in-out hover:-translate-y-1 hover:shadow-xl hover:border-primary/30 active:scale-95">
            <button
              type="button"
              className="flex h-full w-full flex-col items-start justify-between rounded-[inherit] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              onClick={() => setFilters({ ...filters, status: 'open' })}
            >
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Abertos</CardTitle>
              </CardHeader>

              <CardContent>
                <p className="text-3xl font-bold">{stats.open}</p>
              </CardContent>
            </button>
          </Card>

          <Card className="transition-all duration-300 ease-in-out hover:-translate-y-1 hover:shadow-xl hover:border-primary/30 active:scale-95">
            <button
              type="button"
              className="flex h-full w-full flex-col items-start justify-between rounded-[inherit] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              onClick={() => setFilters({ ...filters, status: 'pending' })}
            >
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Em andamento</CardTitle>
              </CardHeader>

              <CardContent>
                <p className="text-3xl font-bold">{stats.inProgress}</p>
              </CardContent>
            </button>
          </Card>

          <Card className="transition-all duration-300 ease-in-out hover:-translate-y-1 hover:shadow-xl hover:border-primary/30 active:scale-95">
            <button
              type="button"
              className="flex h-full w-full flex-col items-start justify-between rounded-[inherit] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              onClick={() => setFilters({ ...filters, status: 'closed' })}
            >
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Resolvidos</CardTitle>
              </CardHeader>

              <CardContent>
                <p className="text-3xl font-bold">{stats.resolved}</p>
              </CardContent>
            </button>
          </Card>
        </div>

        <TicketFilters filters={filters} onChange={setFilters} />

        {loading ? (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {Array.from({ length: 6 }).map((_, index) => (
              <Skeleton key={index} className="h-55 rounded-2xl" />
            ))}
          </div>
        ) : error ? (
          <Card className="border-red-300">
            <CardContent className="flex flex-col items-center justify-center gap-4 py-12 text-center">
              <p className="text-lg font-semibold text-red-500">{error}</p>
              <Button onClick={refetch}>Tentar novamente</Button>
            </CardContent>
          </Card>
        ) : tickets.length === 0 ? (
          <EmptyState />
        ) : (
          <TicketList tickets={tickets} onEdit={updateTicket} onDelete={deleteTicket} />
        )}
      </div>

      <TicketFormDialog open={open} onOpenChange={setOpen} onSubmit={createTicket} />
    </main>
  );
}
