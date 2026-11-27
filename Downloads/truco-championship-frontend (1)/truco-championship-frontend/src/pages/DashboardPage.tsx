import { useEffect, useState } from 'react';
import { ArrowUpRight, CalendarDays, ChevronRight, CircleDot, Crown, Plus, Shield, Swords, Users, WalletCards } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { participantsApi, type Player, type Duo } from '../services/participants';
import { firstName, formatDate } from '../lib/utils';
import { Notice } from '../components/Notice';

const highlights = [
  { id: 'copa-mineira', name: 'Copa Mineira de Truco', category: 'MATA-MATA · DUPLAS', date: '2026-12-05T13:00:00.000Z', slots: '16 duplas', status: 'Inscrições em breve', tone: 'gold' },
  { id: 'desafio-regional', name: 'Desafio Regional', category: 'MATA-MATA · DUPLAS', date: '2026-12-18T13:00:00.000Z', slots: '8 duplas', status: 'Planejamento', tone: 'green' },
];

export function DashboardPage() {
  const { user } = useAuth();
  const [player, setPlayer] = useState<Player | null>(null);
  const [duos, setDuos] = useState<Duo[]>([]);
  const [counts, setCounts] = useState({ players: 0, duos: 0 });
  const [profileMissing, setProfileMissing] = useState(false);

  useEffect(() => {
    participantsApi.myPlayer().then(({ player: value }) => setPlayer(value)).catch(() => setProfileMissing(true));
    participantsApi.players().then((result) => setCounts((old) => ({ ...old, players: result.pagination.total }))).catch(() => undefined);
    participantsApi.duos().then((result) => { setDuos(result.data.slice(0, 2)); setCounts((old) => ({ ...old, duos: result.pagination.total })); }).catch(() => undefined);
  }, []);

  return (
    <div className="dashboard-page page-enter">
      <section className="welcome-row">
        <div><div className="eyebrow"><span /> SEU CENTRO DE COMPETIÇÃO</div><h1>Bom jogo, {firstName(user?.nome)}<span className="title-dot">.</span></h1><p>Um bom campeonato começa com uma boa preparação.</p></div>
        <Link className="btn btn-primary" to="/duos"><Plus size={17} /> Organizar minha dupla</Link>
      </section>
      {profileMissing && <Notice variant="warning">Você ainda não criou seu perfil de jogador. Acesse Jogadores para completar seu cadastro esportivo.</Notice>}
      <section className="hero-banner">
        <div className="hero-text"><div className="hero-label"><span className="hero-label-dot" /> TEMPORADA 2026</div><h2>Na mesa, cada<br /><em>ponto tem história.</em></h2><p>Seu próximo desafio está mais perto do que parece. Prepare a dupla e entre no jogo.</p><Link to="/tournaments" className="btn btn-cream">Explorar campeonatos <ArrowUpRight size={16} /></Link></div>
        <div className="hero-art" aria-hidden="true"><div className="hero-ring ring-a" /><div className="hero-ring ring-b" /><div className="hero-chip">♣</div><div className="hero-card hero-card-a"><span>4</span><b>♣</b><small>ZAP</small></div><div className="hero-card hero-card-b"><span>7</span><b>♥</b><small>COPAS</small></div><div className="hero-spark">✦</div></div>
        <div className="hero-index">01 <span>/</span> 03</div>
      </section>
      <section className="stats-grid">
        <div className="stat-card"><div className="stat-top"><span>JOGADORES CADASTRADOS</span><Users size={18} /></div><div className="stat-value">{counts.players.toString().padStart(2, '0')}</div><div className="stat-foot">Perfis na plataforma <span className="stat-bar"><i style={{ width: `${Math.min(100, counts.players * 5)}%` }} /></span></div></div>
        <div className="stat-card"><div className="stat-top"><span>DUPLAS FORMADAS</span><ShieldIcon /></div><div className="stat-value">{counts.duos.toString().padStart(2, '0')}</div><div className="stat-foot">Duplas cadastradas <span className="stat-bar"><i style={{ width: `${Math.min(100, counts.duos * 10)}%` }} /></span></div></div>
        <div className="stat-card stat-card-accent"><div className="stat-top"><span>MEU PERFIL</span><CircleDot size={18} /></div><div className="stat-profile">{player?.apelido || 'Não criado'}</div><div className="stat-foot">{player ? `${player.cidade || 'Cidade não informada'}${player.estado ? ` · ${player.estado}` : ''}` : 'Complete seu perfil esportivo'} <Link to="/players">Ver <ArrowUpRight size={13} /></Link></div></div>
      </section>
      <section className="content-grid dashboard-content">
        <div className="section-panel featured-panel">
          <div className="section-heading"><div><div className="eyebrow">CALENDÁRIO</div><h2>Próximos campeonatos</h2></div><Link to="/tournaments" className="text-link">Ver todos <ChevronRight size={15} /></Link></div>
          <Notice variant="info">Os campeonatos abaixo são exemplos visuais. A API de torneios ainda está sendo desenvolvida.</Notice>
          <div className="event-list">{highlights.map((event) => <div className="event-row" key={event.id}><div className={`event-date event-${event.tone}`}><strong>{new Date(event.date).getDate()}</strong><span>{new Intl.DateTimeFormat('pt-BR', { month: 'short' }).format(new Date(event.date)).replace('.', '').toUpperCase()}</span></div><div className="event-main"><small>{event.category}</small><strong>{event.name}</strong><span><CalendarDays size={13} /> {formatDate(event.date)} <i>·</i> {event.slots}</span></div><div className="event-side"><span className="status status-muted">{event.status}</span><Link to={`/tournaments/${event.id}`} aria-label={`Ver ${event.name}`}><ArrowUpRight size={17} /></Link></div></div>)}</div>
        </div>
        <div className="section-panel quick-panel"><div className="section-heading"><div><div className="eyebrow">ATALHOS</div><h2>Continue daqui</h2></div></div><Link to="/players" className="quick-action"><span className="quick-icon"><Users size={18} /></span><span><strong>Meu perfil de jogador</strong><small>Apelido, cidade e informações</small></span><ChevronRight size={17} /></Link><Link to="/duos" className="quick-action"><span className="quick-icon"><Shield size={18} /></span><span><strong>Gerenciar duplas</strong><small>Monte sua parceria de jogo</small></span><ChevronRight size={17} /></Link><Link to="/brackets" className="quick-action"><span className="quick-icon"><Swords size={18} /></span><span><strong>Ver chaveamentos</strong><small>Explore o formato mata-mata</small></span><ChevronRight size={17} /></Link><Link to="/game/demo" className="quick-action"><span className="quick-icon"><WalletCards size={18} /></span><span><strong>Mesa digital</strong><small>Conheça a experiência de jogo</small></span><ChevronRight size={17} /></Link></div>
      </section>
      <section className="bottom-duos section-panel"><div className="section-heading"><div><div className="eyebrow">SUA EQUIPE</div><h2>Duplas recentes</h2></div><Link to="/duos" className="text-link">Gerenciar duplas <ChevronRight size={15} /></Link></div>{duos.length ? <div className="duo-mini-grid">{duos.map((duo) => <Link to="/duos" className="duo-mini-card" key={duo.id}><div className="duo-crest">{duo.nome.slice(0, 1).toUpperCase()}</div><div><strong>{duo.nome}</strong><span>{duo.jogadores?.length || 0} integrantes · {duo.status}</span></div><ArrowUpRight size={16} /></Link>)}</div> : <div className="inline-empty"><div className="empty-mark">♧</div><div><strong>Seu time começa com uma parceria.</strong><span>Crie uma dupla para estar pronto para os próximos torneios.</span></div><Link className="btn btn-outline btn-small" to="/duos">Criar dupla <Plus size={14} /></Link></div>}</section>
    </div>
  );
}

function ShieldIcon() { return <Crown size={18} />; }
