import { useState } from 'react';
import { ArrowRight, CircleHelp, Swords, Trophy } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Notice } from '../components/Notice';

const rounds = [
  { title: 'Quartas de final', tag: 'QUARTAS', games: [
    { n: '01', a: 'Os Invictos', b: 'Dupla Central', scoreA: '12', scoreB: '08', winner: 'a', state: 'Encerrada' },
    { n: '02', a: 'Zap & Cia', b: 'Mão de Ferro', scoreA: '09', scoreB: '12', winner: 'b', state: 'Encerrada' },
    { n: '03', a: 'Trinca Mineira', b: 'Os Parceiros', scoreA: '12', scoreB: '10', winner: 'a', state: 'Encerrada' },
    { n: '04', a: 'Dupla do Cerrado', b: 'Reis da Mesa', scoreA: '—', scoreB: '—', winner: '', state: 'Aguardando' },
  ]},
  { title: 'Semifinal', tag: 'SEMIFINAL', games: [
    { n: '05', a: 'Os Invictos', b: 'Mão de Ferro', scoreA: '—', scoreB: '—', winner: '', state: 'Aguardando' },
    { n: '06', a: 'Trinca Mineira', b: 'A definir', scoreA: '—', scoreB: '—', winner: '', state: 'Aguardando' },
  ]},
  { title: 'Final', tag: 'FINAL', games: [
    { n: '07', a: 'A definir', b: 'A definir', scoreA: '—', scoreB: '—', winner: '', state: 'Aguardando' },
  ]},
];

export function BracketPage() {
  const [activeRound, setActiveRound] = useState('Todas');
  return (
    <div className="page-enter">
      <div className="page-title-row"><div><div className="eyebrow">CAMINHO ATÉ A TAÇA</div><h1>Chaveamentos</h1><p>Acompanhe o caminho das duplas até a grande final.</p></div><span className="status status-demo">VISUALIZAÇÃO DEMO</span></div>
      <Notice variant="warning">Chaveamento ilustrativo. A API Brackets ainda não foi implementada; placares e vencedores abaixo são exemplos visuais.</Notice>
      <div className="bracket-tournament-head"><div className="tournament-emblem"><Trophy size={25} /></div><div><small>TORNEIO EM DESTAQUE</small><h2>Copa Mineira de Truco</h2><span>Eliminação simples · 8 duplas · Temporada 2026</span></div><Link className="text-link" to="/tournaments/copa-mineira">Detalhes <ArrowRight size={15} /></Link></div>
      <div className="bracket-toolbar"><div className="segmented-control">{['Todas', 'Quartas', 'Semifinal', 'Final'].map((round) => <button key={round} onClick={() => setActiveRound(round)} className={activeRound === round ? 'selected' : ''}>{round}</button>)}</div><span><span className="legend-dot legend-winner" /> Classificada <span className="legend-dot legend-pending" /> Aguardando</span></div>
      <div className="bracket-board">{rounds.filter((round) => activeRound === 'Todas' || round.tag.toLowerCase().startsWith(activeRound.toLowerCase())).map((round) => <section className="bracket-round" key={round.tag}><div className="round-heading"><span>{round.tag}</span><strong>{round.title}</strong><small>{round.games.length} confronto(s)</small></div><div className={`round-games round-${round.games.length}`}>{round.games.map((game) => <article className="bracket-match" key={game.n}><div className="match-head"><span>CONFRONTO {game.n}</span><span className={game.state === 'Encerrada' ? 'match-finished' : 'match-waiting'}>{game.state}</span></div><div className={`match-team ${game.winner === 'a' ? 'match-winner' : ''}`}><span className="team-seed">{game.n}</span><strong>{game.a}</strong><b>{game.scoreA}</b></div><div className={`match-team ${game.winner === 'b' ? 'match-winner' : ''}`}><span className="team-seed">{String(Number(game.n) + 1).padStart(2, '0')}</span><strong>{game.b}</strong><b>{game.scoreB}</b></div><div className="match-foot"><Swords size={13} /> {game.winner ? 'Vencedor avança' : 'Aguardando resultado'}</div></article>)}</div></section>)}</div>
      <div className="bracket-footnote"><CircleHelp size={16} /> Em um chaveamento real, a classificação de uma dupla será atualizada automaticamente após o confronto ser confirmado pelo backend.</div>
    </div>
  );
}
