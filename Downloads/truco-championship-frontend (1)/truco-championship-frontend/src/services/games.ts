import { api } from '../lib/api';

export interface GameCard {
  distributedCardId: string;
  code: string;
}
export interface GameState {
  gameId: string;
  status: string;
  version: number;
  score: { sideA: number; sideB: number };
  currentHand?: {
    number: number;
    mode: string;
    currentTrick: number;
    currentTurnPlayerId: string | null;
    myCards: GameCard[];
    tableCards: unknown[];
  };
}

// Contratos planejados: o motor Games ainda não foi implementado no backend.
export const gamesApi = {
  get: (id: string) => api(`/games/${id}`),
  getState: (id: string) => api<GameState>(`/games/${id}/state`),
  getPublicState: (id: string) => api(`/games/${id}/public`),
  start: (id: string) => api(`/games/${id}/start`, { method: 'POST' }),
  playCard: (id: string, cardId: string, expectedVersion: number, clientActionId: string) => api(`/games/${id}/play`, { method: 'POST', body: JSON.stringify({ cartaDistribuidaId: cardId, expectedVersion, clientActionId }) }),
  requestTruco: (id: string, valorSolicitado: number, expectedVersion: number, clientActionId: string) => api(`/games/${id}/truco`, { method: 'POST', body: JSON.stringify({ valorSolicitado, expectedVersion, clientActionId }) }),
  respondTruco: (id: string, pedidoId: string, resposta: string, expectedVersion: number, clientActionId: string) => api(`/games/${id}/truco/respond`, { method: 'POST', body: JSON.stringify({ pedidoId, resposta, expectedVersion, clientActionId }) }),
  events: (id: string, afterSequence = 0, limit = 50) => api(`/games/${id}/events?afterSequence=${afterSequence}&limit=${limit}`),
};
