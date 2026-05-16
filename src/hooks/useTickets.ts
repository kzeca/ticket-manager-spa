'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { TicketAPI } from '@/services/TicketApi';
import type { Ticket, TicketFiltersParams, TicketFormData } from '@/types/Ticket.interfaces';
import { toast } from 'sonner';
import { INITIAL_FILTERS } from '@/constrains';

export function useTickets() {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filters, setFilters] = useState<TicketFiltersParams>(INITIAL_FILTERS);

  const fetchTickets = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const params: TicketFiltersParams = {
        search: filters.search,
        status: filters.status,
        priority: filters.priority,
      };

      const data = await TicketAPI.getTickets(params);

      setTickets(data);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Erro ao carregar tickets.';

      setError(message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    const loadTickets = async () => {
      await fetchTickets();
    };

    void loadTickets();
  }, [fetchTickets]);

  const createTicket = async (data: TicketFormData) => {
    try {
      await TicketAPI.createTicket(data);

      toast.success('Ticket criado com sucesso.');

      await fetchTickets();
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Erro ao criar ticket.';

      toast.error(message);
    }
  };

  const updateTicket = async (id: string, data: TicketFormData) => {
    try {
      await TicketAPI.updateTicket(id, data);

      toast.success('Ticket atualizado com sucesso.');

      await fetchTickets();
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Erro ao atualizar ticket.';

      toast.error(message);
    }
  };

  const deleteTicket = async (id: string) => {
    try {
      await TicketAPI.removeTicket(id);

      toast.success('Ticket removido com sucesso.');

      await fetchTickets();
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Erro ao remover ticket.';

      toast.error(message);
    }
  };

  const stats = useMemo(() => {
    return {
      total: tickets.length,
      open: tickets.filter(t => t.status === 'open').length,
      inProgress: tickets.filter(t => t.status === 'pending').length,
      resolved: tickets.filter(t => t.status === 'closed').length,
    };
  }, [tickets]);

  return {
    tickets,
    loading,
    error,
    filters,
    stats,
    setFilters,
    refetch: fetchTickets,
    createTicket,
    updateTicket,
    deleteTicket,
  };
}
