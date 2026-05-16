# Ticket Management

Um sistema simples e funcional para gerenciamento de tickets. A executa um CRUD para o gerenciamento dos tickets.

## Deploy

[ticket-manager-spa.vercel.app](https://ticket-manager-spa.vercel.app/)

## Requisitos

- **Node.js**: v18 ou superior (recomendado v20+)
- **npm**: v9 ou superior

## Como Rodar

### 1. Instalar dependências

```bash
npm install
```

### 2. Iniciar o servidor de desenvolvimento

```bash
npm run dev
```

### 3. Acessar a aplicação

Abra seu navegador e acesse:

```
http://localhost:3000
```

A aplicação estará rodando localmente e se atualizará automaticamente conforme você faz mudanças no código.

## Outros Comandos

```bash
# Build para produção
npm run build

# Iniciar servidor de produção
npm start

# Executar linter
npm run lint

# Formatar código
npm run format
```

## Tecnologias

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS
- Google Generative AI (para recomendações de prioridade)

## Uso de Inteligência Artificial

IA foi utilizada como ferramenta de **apoio** ao desenvolvimento. Abaixo um apanhado honesto de onde e como foi usada.

### Ferramentas utilizadas

| Ferramenta             | Uso                                                                          |
| ---------------------- | ---------------------------------------------------------------------------- |
| **Claude (Anthropic)** | Planejamento de fases, decisões de arquitetura, geração de trechos de código |
| **GitHub Copilot**     | Completions inline durante a escrita de código no VS Code                    |
| **Gemini (Google)**    | Otimização de prompts enviados ao Claude                                     |

### Onde a IA ajudou

- **Planejamento inicial** — estrutura de pastas, ordem das fases de desenvolvimento e escolha da biblioteca de componentes (shadcn/ui).
- **Modelagem de tipos** — esboço das interfaces `Ticket`, `TicketFormData`, `TicketFiltersParams` e dos tipos de IA (`AIRecommendation`, `AIRecommendationState`), mesmo que estes não utilziados.
- **Hook `useTickets`** — geração do esqueleto inicial com `useCallback`, `useMemo` e integração com o `TicketAPI`.
- **Componentes de listagem e formulário** — geração das estruturas base de `TicketPage`, `TicketCard`, `TicketFormDialog` e badges de status/prioridade.
- **Feature de recomendação de prioridade (não implementada)** — fluxo do `useAIPriorityRecommendation`, componente `AIPriorityPill` e prompt enviado ao Gemini.
- **Copilot inline** — completions em `TicketFilters`, correções rápidas de tipagem (quick fix) e autocompletar em trechos repetitivos.

### O que foi revisado e ajustado manualmente

- Nomes de status (`open`, `pending`, `closed`) divergiam entre o que a IA gerou e o que o `TicketAPI` esperava — corrigido manualmente para manter consistência com o service.
- O modelo `gemini-1.5-flash` retornava 404 (depreciado) — identificado e migrado para `gemini-2.0-flash`.
- A chamada à API do Gemini foi refatorada para ficar dentro do `AIService` (classe estática), seguindo o mesmo padrão do `TicketAPI`, em vez de ficar espalhada no hook.
- Ajustes de acessibilidade (`aria-label`, foco em modais) aplicados com auxílio do Copilot após análise manual dos pontos críticos.

### O que não foi gerado por IA (exemplos)

- Decisão de usar `localStorage` com `simulateNetwork` em vez de um mock server externo.
- Estrutura do `TicketAPI` como classe estática com métodos assíncronos.
- Separação do `AIService` como camada própria, espelhando o padrão do `TicketAPI`.
- Função `AssignedTo`.
- Função para adicionar imagens no ticket.
- Estrutura do projeto.
- Ajustes finos de lógica (e.g. filtros), nomeclatura (e.g. Implementação do pascalCase), estilo (e.g. Mudanças do GRID) e boas-práticas (e.g. adição de `/constrains`).

---

> O fluxo completo de prompts, iterações e decisões técnicas ao longo do desenvolvimento está documentado no arquivo "ai_follow_up.docx" [aqui](/docs).
