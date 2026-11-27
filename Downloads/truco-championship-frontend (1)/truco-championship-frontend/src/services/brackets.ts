import { api } from '../lib/api';

export interface BracketTeam {
  registrationId: string | null;
  duo?: { id: string; nome: string } | null;
}
export interface BracketMatch {
  id: string;
  numero: number;
  status: string;
  sideA: BracketTeam;
  sideB: BracketTeam;
  winnerRegistrationId?: string | null;
  games?: Array<{ id: string; numero: number; status: string }>;
}
export interface BracketPhase {
  id: string;
  nome: string;
  ordem: number;
  matches: BracketMatch[];
}

// Contratos planejados: a API Brackets ainda precisa ser implementada no backend.
export const bracketsApi = {
  get: (tournamentId: string) => api<{ tournamentId: string; phases: BracketPhase[] }>(`/tournaments/${tournamentId}/bracket`),
  generate: (tournamentId: string, seeding: 'RANDOM' | 'SEED' = 'RANDOM') => api(`/tournaments/${tournamentId}/bracket/generate`, { method: 'POST', body: JSON.stringify({ seeding, allowByes: true }) }),
  getConfrontation: (id: string) => api(`/confrontations/${id}`),
  confirmResult: (id: string, winnerRegistrationId: string, reason: string) => api(`/confrontations/${id}/confirm-result`, { method: 'POST', body: JSON.stringify({ winnerRegistrationId, reason }) }),
};
