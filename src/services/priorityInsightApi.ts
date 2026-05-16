import { GoogleGenerativeAI } from '@google/generative-ai';
import type { AIRecommendation, TicketPriority } from '../types/Ticket.interfaces';

const VALID_PRIORITIES: TicketPriority[] = ['low', 'medium', 'high', 'critical'];
const MODEL_NAME = 'gemini-2.0-flash';
const MIN_DESCRIPTION_LENGTH = 20;

const genAI = new GoogleGenerativeAI(process.env.NEXT_PUBLIC_GEMINI_API_KEY!);

const buildPrompt = (description: string): string =>
  `
Você é um analista de suporte técnico especializado em triagem de tickets seguindo padrões ITIL.

Analise a descrição abaixo e classifique a prioridade em uma das quatro categorias:
- "low": impacto mínimo, sem urgência, pode aguardar fila normal
- "medium": impacto moderado, afeta um usuário ou processo secundário
- "high": impacto significativo, afeta múltiplos usuários ou processo crítico
- "critical": sistema fora do ar, perda de dados ou impacto em produção imediato

Responda APENAS com um JSON válido, sem markdown, sem texto adicional, neste formato exato:
{"priority":"medium","reason":"Motivo objetivo em uma frase curta","confidence":0.85}

Descrição do ticket: "${description}"
`.trim();

const parseResponse = (raw: string): AIRecommendation => {
  const cleaned = raw.replace(/```json|```/g, '').trim();
  const parsed = JSON.parse(cleaned);

  if (!VALID_PRIORITIES.includes(parsed.priority)) {
    throw new Error(`Prioridade inválida recebida: "${parsed.priority}"`);
  }

  return {
    priority: parsed.priority as TicketPriority,
    reason: String(parsed.reason).trim(),
    confidence: Number(parsed.confidence),
  };
};

export class AIService {
  static async analyzePriority(text: string, signal?: AbortSignal): Promise<AIRecommendation> {
    if (text.trim().length < MIN_DESCRIPTION_LENGTH) {
      throw new Error('Descrição muito curta para análise.');
    }

    const model = genAI.getGenerativeModel({ model: MODEL_NAME });
    const result = await model.generateContent(buildPrompt(text.trim()));
    const raw = result.response.text().trim();

    return parseResponse(raw);
  }
}
