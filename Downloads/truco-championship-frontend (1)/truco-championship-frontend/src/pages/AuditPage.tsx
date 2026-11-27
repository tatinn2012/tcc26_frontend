import { useState } from 'react';
import { Activity, CalendarDays, Filter, Search, ShieldCheck } from 'lucide-react';
import { Notice } from '../components/Notice';

const logs = [
  { id: 'LOG-00081', actor: 'Organizador demonstração', action: 'TORNEIO_CRIADO', entity: 'Copa Mineira de Truco', date: '13/11/2026 14:22', tone: 'green' },
  { id: 'LOG-00080', actor: 'Árbitro demonstração', action: 'RESULTADO_CONFIRMADO', entity: 'Confronto 04 · Quartas', date: '13/11/2026 13:48', tone: 'gold' },
  { id: 'LOG-00079', actor: 'Organizador demonstração', action: 'INSCRICAO_CONFIRMADA', entity: 'Dupla Os Invictos', date: '12/11/2026 18:05', tone: 'green' },
  { id: 'LOG-00078', actor: 'Sistema', action: 'CHAVEAMENTO_GERADO', entity: 'Copa Mineira de Truco', date: '12/11/2026 17:41', tone: 'blue' },
];

export function AuditPage() {
  const [search, setSearch] = useState('');
  const filtered = logs.filter((log) => `${log.actor} ${log.action} ${log.entity}`.toLowerCase().includes(search.toLowerCase()));
  return (
    <div className="page-enter">
      <div className="page-title-row"><div><div className="eyebrow">CONTROLE E TRANSPARÊNCIA</div><h1>Auditoria</h1><p>Histórico de ações administrativas e alterações importantes da plataforma.</p></div><span className="status status-demo">ÁREA ADMINISTRATIVA · DEMO</span></div>
      <Notice variant="warning">Prévia visual: o módulo Audit ainda não está conectado. Os registros abaixo são fictícios e o acesso real deverá ser protegido por autorização no backend.</Notice>
      <div className="audit-summary"><div><span>EVENTOS NESTA PRÉVIA</span><strong>04</strong><small><Activity size={13} /> Últimas atividades</small></div><div><span>TIPOS DE AÇÃO</span><strong>03</strong><small><ShieldCheck size={13} /> Operações administrativas</small></div><div><span>PERÍODO</span><strong>48h</strong><small><CalendarDays size={13} /> Janela ilustrativa</small></div></div>
      <section className="section-panel audit-panel"><div className="section-heading"><div><div className="eyebrow">REGISTRO DE EVENTOS</div><h2>Atividade recente</h2></div><button className="btn btn-outline btn-small" disabled><Filter size={14} /> Filtros avançados</button></div><div className="search-box audit-search"><Search size={16} /><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Buscar usuário, ação ou entidade..." /></div><div className="audit-table-wrap"><table className="audit-table"><thead><tr><th>EVENTO</th><th>RESPONSÁVEL</th><th>ENTIDADE</th><th>DATA</th></tr></thead><tbody>{filtered.map((log) => <tr key={log.id}><td><span className={`audit-event-dot dot-${log.tone}`} /> <strong>{log.action}</strong><small>{log.id}</small></td><td>{log.actor}</td><td>{log.entity}</td><td>{log.date}</td></tr>)}</tbody></table>{filtered.length === 0 && <div className="audit-no-results">Nenhum evento corresponde à busca.</div>}</div><div className="audit-footer-note">A API deverá registrar ator, ação, entidade, identificador e metadados sem expor dados sensíveis.</div></section>
    </div>
  );
}
