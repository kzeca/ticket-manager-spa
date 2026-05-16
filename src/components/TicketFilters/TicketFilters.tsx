import { Search, X } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { TicketFiltersParams } from '@/types/Ticket.interfaces';
import { Field, FieldLabel } from '../ui/field';
import { INITIAL_FILTERS, PRIORITY_LABELS, STATUS_LABELS } from '@/constrains';

interface TicketFiltersProps {
  filters: TicketFiltersParams;
  onChange: (filters: TicketFiltersParams) => void;
}

export function TicketFilters({ filters, onChange }: TicketFiltersProps) {
  const activeFilters: { label: string; onRemove: () => void }[] = [];

  if (filters.search?.trim()) {
    activeFilters.push({
      label: `Busca: "${filters.search}"`,
      onRemove: () => onChange({ ...filters, search: '' }),
    });
  }

  if (filters.status !== 'all') {
    activeFilters.push({
      label: `Status: ${STATUS_LABELS[filters.status!] ?? filters.status}`,
      onRemove: () => onChange({ ...filters, status: 'all' }),
    });
  }

  if (filters.priority !== 'all') {
    activeFilters.push({
      label: `Prioridade: ${PRIORITY_LABELS[filters.priority!] ?? filters.priority}`,
      onRemove: () => onChange({ ...filters, priority: 'all' }),
    });
  }

  const isFiltered = activeFilters.length > 0;

  return (
    <div className="flex flex-col gap-3">
      <div className="grid gap-4 rounded-2xl border bg-background p-4 md:grid-cols-3">
        <Field className="justify-end">
          <FieldLabel htmlFor="ticket-search" className="sr-only">
            Buscar ticket
          </FieldLabel>

          <div className="relative flex items-end">
            <Search className="absolute left-3 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

            <Input
              id="ticket-search"
              type="search"
              placeholder="Buscar ticket..."
              className="pl-9"
              value={filters.search}
              onChange={e => onChange({ ...filters, search: e.target.value })}
            />
          </div>
        </Field>

        <Field>
          <FieldLabel>Status</FieldLabel>

          <Select
            value={filters.status}
            onValueChange={value =>
              onChange({ ...filters, status: value as TicketFiltersParams['status'] })
            }
          >
            <SelectTrigger>
              <SelectValue placeholder="Status" />
            </SelectTrigger>

            <SelectContent>
              <SelectItem value="all">Todos</SelectItem>
              <SelectItem value="open">Aberto</SelectItem>
              <SelectItem value="pending">Em andamento</SelectItem>
              <SelectItem value="closed">Resolvido</SelectItem>
            </SelectContent>
          </Select>
        </Field>

        <Field>
          <FieldLabel>Prioridade</FieldLabel>

          <Select
            value={filters.priority}
            onValueChange={value =>
              onChange({ ...filters, priority: value as TicketFiltersParams['priority'] })
            }
          >
            <SelectTrigger>
              <SelectValue placeholder="Prioridade" />
            </SelectTrigger>

            <SelectContent>
              <SelectItem value="all">Todas</SelectItem>
              <SelectItem value="low">Baixa</SelectItem>
              <SelectItem value="medium">Média</SelectItem>
              <SelectItem value="high">Alta</SelectItem>
              <SelectItem value="critical">Crítica</SelectItem>
            </SelectContent>
          </Select>
        </Field>
      </div>

      {isFiltered && (
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm text-muted-foreground">Filtros ativos:</span>

          {activeFilters.map(({ label, onRemove }) => (
            <Badge key={label} variant="secondary" className="flex items-center gap-1 pr-1.5">
              {label}
              <button
                type="button"
                onClick={onRemove}
                className="ml-1 rounded-full p-0.5 hover:bg-muted-foreground/20 transition-colors"
                aria-label={`Remover filtro ${label}`}
              >
                <X className="h-3 w-3" />
              </button>
            </Badge>
          ))}

          <Button
            variant="ghost"
            size="sm"
            className="h-6 px-2 text-xs text-muted-foreground hover:text-foreground"
            onClick={() => onChange(INITIAL_FILTERS)}
          >
            Redefinir tudo
          </Button>
        </div>
      )}
    </div>
  );
}
