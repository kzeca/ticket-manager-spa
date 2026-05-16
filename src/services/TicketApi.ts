import { Ticket, TicketFormData, TicketFiltersParams } from '../types/Ticket.interfaces';

const STORAGE_KEY = 'tickets-data';
const NETWORK_DELAY = {
  min: 500,
  max: 1500,
};

const ERROR_RATE = 0.05;

const mockTickets: Ticket[] = [
  {
    id: crypto.randomUUID(),
    title: 'Erro ao acessar dashboard',
    description: 'Usuário relata tela branca ao acessar o dashboard.',
    status: 'open',
    priority: 'high',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: crypto.randomUUID(),
    title: 'Atualizar permissões',
    description: 'Adicionar acesso de leitura para equipe financeira.',
    status: 'pending',
    priority: 'medium',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: crypto.randomUUID(),
    title: 'Botão com cor errada',
    description: 'Botão de "Salvar" está em #ff0000 em vez de #007bff.',
    status: 'pending',
    priority: 'low',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

const getRandomDelay = () => {
  return (
    Math.floor(Math.random() * (NETWORK_DELAY.max - NETWORK_DELAY.min + 1)) + NETWORK_DELAY.min
  );
};

const simulateNetwork = async () => {
  await new Promise(resolve => setTimeout(resolve, getRandomDelay()));
  const failRate = Math.random() < ERROR_RATE;

  if (failRate) {
    throw new Error('Erro inesperado. Tente novamente mais tarde.');
  }
};

const loadTickets = (): Ticket[] => {
  const ticketData = localStorage.getItem(STORAGE_KEY);
  console.log('Carregando tickets do localStorage:', ticketData);
  if (!ticketData) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(mockTickets));
    return mockTickets;
  }

  try {
    return JSON.parse(ticketData);
  } catch {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(mockTickets));
    return mockTickets;
  }
};

const saveTickets = (tickets: Ticket[]) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tickets));
};

export class TicketAPI {
  static async getTickets(params?: TicketFiltersParams): Promise<Ticket[]> {
    await simulateNetwork();
    let tickets = loadTickets();

    if (params?.search) {
      const search = params.search.toLowerCase();

      tickets = tickets.filter(
        ticket =>
          ticket.title.toLowerCase().includes(search) ||
          ticket.description.toLowerCase().includes(search)
      );
    }

    if (params?.status && params.status !== 'all') {
      tickets = tickets.filter(ticket => ticket.status === params.status);
    }

    if (params?.priority && params.priority !== 'all') {
      tickets = tickets.filter(ticket => ticket.priority === params.priority);
    }

    return tickets.sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }

  static async getTicketById(id: string): Promise<Ticket | null> {
    await simulateNetwork();

    const tickets = loadTickets();
    return tickets.find(ticket => ticket.id === id) ?? null;
  }

  static async createTicket(data: TicketFormData): Promise<Ticket> {
    await simulateNetwork();

    const tickets = loadTickets();

    const newTicket: Ticket = {
      ...data,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    tickets.push(newTicket);

    saveTickets(tickets);

    return newTicket;
  }

  static async updateTicket(id: string, data: Partial<TicketFormData>): Promise<Ticket> {
    await simulateNetwork();

    const tickets = loadTickets();

    const existingTicket = tickets.find(t => t.id === id);
    if (!existingTicket) {
      throw new Error('Ticket não encontrado');
    }

    const updatedTicket: Ticket = {
      ...existingTicket,
      ...data,
      updatedAt: new Date().toISOString(),
    };
    const updatedTickets = tickets.map(t => (t.id === id ? updatedTicket : t));

    saveTickets(updatedTickets);

    return updatedTicket;
  }

  static async removeTicket(id: string): Promise<void> {
    await simulateNetwork();

    const tickets = loadTickets();
    const updatedTickets = tickets.filter(t => t.id !== id);

    saveTickets(updatedTickets);
  }
}
