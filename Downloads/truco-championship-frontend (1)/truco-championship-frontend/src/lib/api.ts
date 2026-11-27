const API_ROOT = (import.meta.env.VITE_API_URL || 'http://localhost:3333').replace(/\/$/, '');
export const API_BASE = `${API_ROOT}/api/v1`;

let accessToken: string | null = null;

export function setAccessToken(token: string | null) {
  accessToken = token;
}

export class ApiError extends Error {
  status: number;
  code?: string;
  details?: unknown;

  constructor(message: string, status: number, code?: string, details?: unknown) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

export async function api<T>(path: string, options: RequestInit = {}): Promise<T> {
  const headers = new Headers(options.headers);
  if (options.body && !headers.has('Content-Type')) headers.set('Content-Type', 'application/json');
  if (accessToken) headers.set('Authorization', `Bearer ${accessToken}`);

  let response: Response;
  try {
    response = await fetch(`${API_BASE}${path.startsWith('/') ? path : `/${path}`}`, {
      ...options,
      headers,
    });
  } catch {
    throw new ApiError('Não foi possível conectar à API. Confira se o backend está rodando.', 0, 'NETWORK_ERROR');
  }

  if (response.status === 204) return undefined as T;
  const payload = await response.json().catch(() => null);
  if (!response.ok) {
    throw new ApiError(
      payload?.message || `A API respondeu com status ${response.status}.`,
      response.status,
      payload?.error,
      payload?.details,
    );
  }
  return payload as T;
}


export function plannedModuleMessage(moduleName: string) {
  return `${moduleName} ainda não está disponível no backend. Esta tela está em modo de demonstração; os dados não serão gravados.`;
}
