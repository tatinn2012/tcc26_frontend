import { useEffect, useState } from 'react';
import { ArrowLeft, Eye, Flag, Info, LockKeyhole, MessageCircle, MoreHorizontal, Radio, Shield, Volume2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Notice } from '../components/Notice';
import { disconnectSocket, getSocket } from '../lib/socket';

const hand = [
  { rank: 'A', suit: '♠', red: false },
  { rank: '7', suit: '♦', red: true },
  { rank: '3', suit: '♣', red: false },
];

export function GameRoomPage() {
  const [showRules, setShowRules] = useState(false);
  const [socketStatus, setSocketStatus] = useState<'connecting' | 'connected' | 'offline'>('connecting');

  useEffect(() => {
    const socket = getSocket();
    const onConnect = () => setSocketStatus('connected');
    const onDisconnect = () => setSocketStatus('offline');
    const onConnectError = () => setSocketStatus('offline');
    socket.on('connect', onConnect);
    socket.on('disconnect', onDisconnect);
    socket.on('connect_error', onConnectError);
    socket.connect();
    return () => {
      socket.off('connect', onConnect);
      socket.off('disconnect', onDisconnect);
      socket.off('connect_error', onConnectError);
      disconnectSocket();
    };
  }, []);
  return (
    <div className="page-enter game-page">
      <div className="page-title-row game-title-row"><div><div className="eyebrow">MESA DIGITAL · SALA DE DEMONSTRAÇÃO</div><h1>É hora da mão.</h1><p>Uma prévia da experiência de jogo do Truco Championship.</p></div><Link to="/tournaments" className="btn btn-outline"><ArrowLeft size={16} /> Sair da mesa</Link></div>
      <Notice variant="warning">Demonstração visual: o motor Games e os eventos de partida ainda não estão implementados. As cartas e o placar abaixo são fictícios; nenhuma jogada será enviada ao servidor.</Notice>
      <div className="game-room-shell">
        <div className="game-topline"><div className="room-code"><span className="live-indicator" /> SALA <strong>TC-2026-004</strong></div><div className="room-tools"><span className={`socket-status socket-${socketStatus}`}><i /> {socketStatus === 'connected' ? 'Socket conectado' : socketStatus === 'connecting' ? 'Conectando...' : 'Socket offline'}</span><span><Eye size={14} /> 12 espectadores (demo)</span><button className="icon-button" onClick={() => setShowRules(!showRules)} title="Regras"><Info size={17} /></button><button className="icon-button" title="Mais opções"><MoreHorizontal size={18} /></button></div></div>
        {showRules && <div className="rules-popover"><strong>Regras de demonstração</strong><p>Truco mineiro · 2 jogadores por dupla · partida ilustrativa até 12 pontos. O regulamento definitivo será carregado do snapshot de regras do jogo.</p></div>}
        <div className="game-scoreboard"><div className="score-side score-side-a"><small>DUPLA A</small><strong>Os Invictos</strong><b>06</b><span>2 vazas</span></div><div className="score-center"><span>FASE DE GRUPOS</span><strong>VS</strong><small>MÃO 04 · VAZA 2</small></div><div className="score-side score-side-b"><small>DUPLA B</small><strong>Zap & Cia</strong><b>04</b><span>1 vaza</span></div></div>
        <div className="table-felt"><div className="felt-stitch" /><div className="table-player player-top"><div className="avatar avatar-table">MC</div><div><strong>Marcos Costa</strong><span>PARCEIRO · DUPLA B</span></div><div className="turn-indicator">AGUARDANDO</div></div><div className="table-player player-left"><div className="avatar avatar-table">RF</div><div><strong>Rafael Ferreira</strong><span>CAPITÃO · DUPLA A</span></div></div><div className="table-player player-right"><div className="avatar avatar-table">JP</div><div><strong>João Pereira</strong><span>PARCEIRO · DUPLA A</span></div></div><div className="table-center"><div className="table-brand"><span>♧</span><small>TRUCO</small></div><div className="played-cards"><div className="mini-playing-card"><span>3</span><b>♣</b></div><div className="mini-playing-card red-card"><span>Q</span><b>♥</b></div><div className="card-placeholder">?</div><div className="card-placeholder">?</div></div><div className="table-status">Vaza em andamento <i /></div></div><div className="table-player player-bottom"><div className="avatar avatar-table avatar-current">EU</div><div><strong>Você</strong><span>CAPITÃO · DUPLA B</span></div><div className="turn-indicator turn-you">SUA VEZ (DEMO)</div></div></div>
        <div className="game-hand-area"><div className="hand-title"><div><small>SUAS CARTAS</small><strong>Mão privada de demonstração</strong></div><span><LockKeyhole size={13} /> VISÍVEL APENAS PARA VOCÊ NO JOGO REAL</span></div><div className="hand-cards">{hand.map((card, index) => <div className={`playing-card hand-card ${card.red ? 'red-card' : ''}`} key={`${card.rank}${card.suit}`} style={{ transform: `rotate(${(index - 1) * 5}deg)` }}><span>{card.rank}</span><b>{card.suit}</b><small>{card.rank}{card.suit}</small></div>)}</div><div className="game-actions"><button className="btn btn-primary" disabled>Jogar carta <LockKeyhole size={15} /></button><button className="btn btn-outline" disabled>Truco! <MessageCircle size={15} /></button><button className="btn btn-ghost" disabled><Flag size={15} /> Correr</button></div><div className="game-disabled-caption">Ações desativadas até a implementação do motor de jogo e validação de turnos no backend.</div></div>
      </div>
      <div className="game-bottom-info"><div><Shield size={16} /><span>As cartas são privadas e distribuídas pelo servidor.</span></div><div><Radio size={16} /><span>Atualizações em tempo real via Socket.IO.</span></div><div><Volume2 size={16} /><span>Histórico de chamadas e pontuação auditável.</span></div></div>
    </div>
  );
}
