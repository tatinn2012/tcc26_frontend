import { io, type Socket } from 'socket.io-client';

const SOCKET_URL = (import.meta.env.VITE_API_URL || 'http://localhost:3333').replace(/\/$/, '');
let socket: Socket | null = null;

/**
 * Conexão básica com o Socket.IO atual do backend.
 * O backend ainda não implementa autenticação do handshake nem salas de jogo.
 * Não enviar cartas, comandos de jogo ou dados privados por esta conexão ainda.
 */
export function getSocket(): Socket {
  if (!socket) {
    socket = io(SOCKET_URL, {
      autoConnect: false,
      transports: ['websocket', 'polling'],
      reconnection: true,
      reconnectionAttempts: 5,
    });
  }
  return socket;
}

export function disconnectSocket() {
  socket?.disconnect();
  socket = null;
}
