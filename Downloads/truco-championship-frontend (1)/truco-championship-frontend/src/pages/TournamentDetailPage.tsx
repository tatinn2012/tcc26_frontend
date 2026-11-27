import { ArrowLeft, CalendarDays, CheckCircle2, Clock3, MapPin, Shield, Trophy, Users } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { Notice } from '../components/Notice';

const items: Record<string, { title: string; date: string; subtitle: string; teams: string; description: string; accent: string }> = {
  'copa-mineira': { title: 'Copa Mineira de Truco', date: '05 DEZ 2026 · 13H', subtitle: 'Uberlândia, Minas Gerais', teams: '16 duplas', description: 'Uma competição de truco mineiro em duplas, com chaveamento de eliminação simples e decisão em mesa digital.', accent: 'gold' },
  'desafio-regional': { title: 'Desafio Regional de Duplas', date: '18 DEZ 2026 · 13H', subtitle: 'Triângulo Mineiro', teams: '8 duplas', description: 'Uma disputa regional para reunir duplas e celebrar o truco mineiro.', accent: 'green' },
  'torneio-da-praca': { title: 'Torneio da Praça', date: '10 JAN 2027 · 13H', subtitle: 'Minas Gerais', teams: '32 duplas', description: 'Edição especial de pré-temporada com formato mata-mata.', accent: 'blue' },
};

export function TournamentDetailPage() {
  const { id = '' } = useParams();
  const item = items[id] || items['copa-mineira'];
  return (
    <div className="page-enter">
      <Link to="/tournaments" className="back-link"><ArrowLeft size={16} /> Voltar aos campeonatos</Link>
      <Notice variant="warning">Esta é uma página demonstrativa. O backend ainda não oferece consulta de torneios, inscrição ou gerenciamento.</Notice>
      <section className={`tournament-detail-hero detail-${item.accent}`}><div className="eyebrow eyebrow-light"><span /> TORNEIO DE TRUCO MINEIRO</div><span className="status status-demo">PRÉ-VISUALIZAÇÃO</span><h1>{item.title}</h1><p>{item.description}</p><div className="detail-meta"><span><CalendarDays size={16} /> {item.date}</span><span><MapPin size={16} /> {item.subtitle}</span></div></section>
      <div className="detail-layout"><section className="section-panel"><div className="section-heading"><div><div className="eyebrow">SOBRE A DISPUTA</div><h2>Informações do campeonato</h2></div></div><p className="body-copy">O campeonato será disputado no formato de eliminação simples. As duplas avançam de fase conforme os resultados dos confrontos. O regulamento oficial será publicado pelo organizador antes da abertura das inscrições.</p><div className="detail-info-grid"><div><Users size={18} /><small>PARTICIPANTES</small><strong>{item.teams}</strong></div><div><Trophy size={18} /><small>FORMATO</small><strong>Mata-mata</strong></div><div><Shield size={18} /><small>MODALIDADE</small><strong>Truco mineiro</strong></div><div><Clock3 size={18} /><small>STATUS</small><strong>Em planejamento</strong></div></div></section><aside className="section-panel registration-panel"><div className="eyebrow">INSCRIÇÕES</div><h2>Prepare sua dupla.</h2><p>Quando o módulo de torneios estiver disponível, você poderá inscrever uma dupla completa por aqui.</p><div className="registration-line"><CheckCircle2 size={16} /> Dupla com dois jogadores</div><div className="registration-line"><CheckCircle2 size={16} /> Perfil esportivo ativo</div><button className="btn btn-primary btn-full" disabled>Inscrições indisponíveis <Clock3 size={15} /></button><small className="muted">Funcionalidade aguardando implementação do backend.</small></aside></div>
    </div>
  );
}
