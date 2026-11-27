import { api } from '../lib/api';

export type TournamentStatus = 'DRAFT' | 'REGISTRATION_OPEN' | 'REGISTRATION_CLOSED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED';
export interface Tournament {
  id: string;
  nome: string;
  descricao?: string | null;
  formato: 'SINGLE_ELIMINATION';
  status: TournamentStatus;
  limiteDuplas: number;
  regrasId: string;
  organizadorId: string;
  inicioEm?: string | null;
}
export interface RuleSet {
  id: string;
  nome: string;
  modalidade: 'MINEIRO';
  versao: number;
  configuracao: Record<string, unknown>;
}
export interface Registration {
  id: string;
  torneioId: string;
  duplaId: string;
  status: string;
  inscritoEm?: string;
}

// Contratos planejados: só chamar depois de implementar as rotas no backend.
export const tournamentsApi = {
  list: (query = '') => api<{ data: Tournament[]; pagination?: unknown }>(`/tournaments${query}`),
  get: (id: string) => api<{ tournament: Tournament }>(`/tournaments/${id}`),
  create: (body: Pick<Tournament, 'nome' | 'formato' | 'limiteDuplas' | 'regrasId'> & { descricao?: string; inicioEm?: string }) => api<{ tournament: Tournament }>('/tournaments', { method: 'POST', body: JSON.stringify(body) }),
  update: (id: string, body: Partial<Pick<Tournament, 'nome' | 'descricao' | 'limiteDuplas' | 'regrasId' | 'inicioEm'>>) => api<{ tournament: Tournament }>(`/tournaments/${id}`, { method: 'PATCH', body: JSON.stringify(body) }),
  openRegistration: (id: string) => api(`/tournaments/${id}/open-registration`, { method: 'POST' }),
  closeRegistration: (id: string) => api(`/tournaments/${id}/close-registration`, { method: 'POST' }),
  start: (id: string) => api(`/tournaments/${id}/start`, { method: 'POST' }),
  cancel: (id: string, reason: string) => api(`/tournaments/${id}/cancel`, { method: 'POST', body: JSON.stringify({ reason }) }),
  listRegistrations: (id: string) => api<{ data: Registration[] }>(`/tournaments/${id}/registrations`),
  registerDuo: (id: string, duplaId: string) => api(`/tournaments/${id}/registrations`, { method: 'POST', body: JSON.stringify({ duplaId }) }),
};
