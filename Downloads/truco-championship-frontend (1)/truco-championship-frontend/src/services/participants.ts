import { api } from '../lib/api';

export interface Player {
  id: string;
  usuarioId?: string;
  apelido: string;
  fotoUrl?: string | null;
  cidade?: string | null;
  estado?: string | null;
  status: string;
  criadoEm?: string;
}

export interface DuoMember {
  duplaId: string;
  jogadorId: string;
  apelido: string;
  fotoUrl?: string | null;
  cidade?: string | null;
  estado?: string | null;
  status?: string;
  papel: 'CAPTAIN' | 'PARTNER';
}

export interface Duo {
  id: string;
  nome: string;
  criadorUsuarioId?: string | null;
  status: string;
  jogadores: DuoMember[];
  criadaEm?: string;
}

export interface Paginated<T> {
  data: T[];
  pagination: { page: number; limit: number; total: number; totalPages: number };
}

export const participantsApi = {
  players: (page = 1, search = '') => api<Paginated<Player>>(`/players?page=${page}&limit=20${search ? `&search=${encodeURIComponent(search)}` : ''}`),
  myPlayer: () => api<{ player: Player }>('/players/me'),
  createPlayer: (body: { apelido: string; cidade?: string; estado?: string; fotoUrl?: string | null }) => api<{ player: Player; message: string }>('/players', { method: 'POST', body: JSON.stringify(body) }),
  updatePlayer: (body: Partial<Player>) => api<{ player: Player; message: string }>('/players/me', { method: 'PATCH', body: JSON.stringify(body) }),
  duos: (page = 1, search = '') => api<Paginated<Duo>>(`/duos?page=${page}&limit=20${search ? `&search=${encodeURIComponent(search)}` : ''}`),
  createDuo: (body: { nome: string; jogadores: { jogadorId: string; papel: 'CAPTAIN' | 'PARTNER' }[] }) => api<{ duo: Duo; message: string }>('/duos', { method: 'POST', body: JSON.stringify(body) }),
  updateDuo: (id: string, nome: string) => api<{ duo: Duo; message: string }>(`/duos/${id}`, { method: 'PATCH', body: JSON.stringify({ nome }) }),
  replaceMembers: (id: string, jogadores: { jogadorId: string; papel: 'CAPTAIN' | 'PARTNER' }[]) => api<{ duo: Duo; message: string }>(`/duos/${id}/members`, { method: 'PUT', body: JSON.stringify({ jogadores }) }),
};
