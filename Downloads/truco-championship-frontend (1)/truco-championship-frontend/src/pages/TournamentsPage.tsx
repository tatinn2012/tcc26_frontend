import { CalendarDays, ChevronRight, Filter, MapPin, Plus, Search, Trophy, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Notice } from '../components/Notice';
import { formatDate } from '../lib/utils';
import { useState } from 'react';
import { Modal } from '../components/Modal';

const demos = [
  { id: 'copa-mineira', title: 'Copa Mineira de Truco', subtitle: 'Edição de abertura · Uberlândia, MG', date: '2026-12-05T13:00:00.000Z', teams: '16 duplas', stage: 'Inscrições em breve', status: 'REGISTRATION_OPEN', accent: 'gold', prize: 'Troféu + premiação' },
  { id: 'desafio-regional', title: 'Desafio Regional de Duplas', subtitle: 'Circuito regional · Triângulo Mineiro', date: '2026-12-18T13:00:00.000Z', teams: '8 duplas', stage: 'Em planejamento', status: 'DRAFT', accent: 'green', prize: 'Troféu do circuito' },
  { id: 'torneio-da-praca', title: 'Torneio da Praça', subtitle: 'Edição especial · Minas Gerais', date: '2027-01-10T13:00:00.000Z', teams: '32 duplas', stage: 'Pré-temporada', status: 'DRAFT', accent: 'blue', prize: 'A definir' },
];

export function TournamentsPage() {
  const [createOpen, setCreateOpen] = useState(false);
  return (
    <div className="page-enter">
      <div className="page-title-row"><div><div className="eyebrow">COMPETIÇÃO ORGANIZADA</div><h1>Campeonatos</h1><p>Descubra disputas, acompanhe os torneios e prepare sua dupla.</p></div><button className="btn btn-primary" onClick={() => setCreateOpen(true)}><Plus size={17} /> Criar campeonato</button></div>
      <Notice variant="warning">Modo demonstração: o módulo Tournaments ainda não existe no backend. Estes campeonatos são exemplos de interface; inscrições e criação não serão gravadas.</Notice>
      <div className="tournament-toolbar"><div className="search-box"><Search size={17} /><input placeholder="Buscar campeonato..." disabled /></div><button className="btn btn-outline btn-small" disabled><Filter size={15} /> Filtros</button><span className="toolbar-caption">Dados demonstrativos</span></div>
      <div className="tournament-feature"><div className="tournament-feature-copy"><div className="eyebrow eyebrow-light"><span /> TEMPORADA MINEIRA</div><h2>O próximo campeão<br /><em>pode ser você.</em></h2><p>Competições no formato mata-mata, duplas bem alinhadas e uma mesa para decidir no jogo.</p><div className="feature-meta"><span><Users size={15} /> Duplas</span><span><Trophy size={15} /> Mata-mata</span><span><MapPin size={15} /> Minas Gerais</span></div></div><div className="tournament-feature-art"><div className="medal-medallion"><Trophy size={55} /><span>TC</span></div><div className="medal-orbit orbit-one" /><div className="medal-orbit orbit-two" /></div></div>
      <div className="section-heading tournament-heading"><div><div className="eyebrow">AGENDA</div><h2>Em destaque</h2></div><span className="status status-demo">EXEMPLOS</span></div>
      <div className="tournament-grid">{demos.map((item, index) => <article className="tournament-card" key={item.id}><div className={`tournament-cover cover-${item.accent}`}><span className="cover-index">0{index + 1} / TEMPORADA</span><div className="cover-symbol">{index === 0 ? '♣' : index === 1 ? '♠' : '♦'}</div><span className="cover-format">MATA-MATA · 2 × 2</span></div><div className="tournament-card-body"><span className="status status-demo">DEMONSTRAÇÃO</span><h3>{item.title}</h3><p>{item.subtitle}</p><div className="tournament-facts"><span><CalendarDays size={14} /> {formatDate(item.date)}</span><span><Users size={14} /> {item.teams}</span></div><div className="tournament-card-bottom"><span>{item.stage}</span><Link to={`/tournaments/${item.id}`}>Ver detalhes <ChevronRight size={15} /></Link></div></div></article>)}</div>
      {createOpen && <Modal title="Criar campeonato" subtitle="Prévia do formulário de criação. O endpoint POST /tournaments ainda não existe no backend." onClose={() => setCreateOpen(false)}><form className="form-stack modal-form" onSubmit={(event) => event.preventDefault()}><Notice variant="warning">O formulário está pronto visualmente, mas não envia dados enquanto a API Tournaments não for implementada.</Notice><label>Nome do campeonato<input required minLength={2} maxLength={120} placeholder="Ex.: Copa Mineira de Truco" /></label><label>Descrição<textarea rows={3} placeholder="Apresente o campeonato, o regulamento e a proposta da disputa." /></label><div className="form-two"><label>Limite de duplas<input type="number" min={2} max={128} defaultValue={16} /></label><label>Formato<select defaultValue="SINGLE_ELIMINATION"><option value="SINGLE_ELIMINATION">Mata-mata</option></select></label></div><label>ID do conjunto de regras<input placeholder="UUID de regras_truco" /></label><label>Data de início<input type="datetime-local" /></label><button type="button" className="btn btn-primary btn-full" disabled>Criar campeonato — backend pendente <Plus size={15} /></button></form></Modal>}
    </div>
  );
}
