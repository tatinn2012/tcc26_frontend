import { useState } from 'react';
import { BookOpen, Check, ChevronRight, ClipboardList, Plus, Shield, Trophy } from 'lucide-react';
import { Modal } from '../components/Modal';
import { Notice } from '../components/Notice';

const ruleItems = [
  { id: 'mineiro-base', title: 'Truco Mineiro · Regulamento base', version: 'Versão 1.0', status: 'REFERÊNCIA', description: 'Conjunto inicial de regras para competições de truco mineiro em duplas.', points: '12 pontos', cards: '40 cartas', calls: '2 · 4 · 6 · 10 · 12' },
  { id: 'mineiro-classico', title: 'Truco Mineiro · Clássico', version: 'Modelo demonstrativo', status: 'RASCUNHO', description: 'Prévia de configuração para uma organização que deseja definir regras próprias.', points: '12 pontos', cards: '40 cartas', calls: 'Configurável' },
];

export function RulesPage() {
  const [open, setOpen] = useState(false);
  return (
    <div className="page-enter">
      <div className="page-title-row"><div><div className="eyebrow">REGULAMENTO DA COMPETIÇÃO</div><h1>Regras do truco</h1><p>Consulte e organize os conjuntos de regras utilizados nos campeonatos.</p></div><button className="btn btn-primary" onClick={() => setOpen(true)}><Plus size={17} /> Novo regulamento</button></div>
      <Notice variant="warning">Prévia visual: os endpoints de Rules ainda não foram implementados. Os conjuntos abaixo são exemplos e não representam um regulamento oficial universal do truco mineiro.</Notice>
      <div className="rules-intro"><div className="rules-intro-icon"><BookOpen size={25} /></div><div><small>CONFIGURAÇÃO POR CAMPEONATO</small><h2>Uma regra, uma versão, uma referência.</h2><p>O backend deverá congelar o snapshot das regras utilizado em cada jogo para preservar o histórico da competição.</p></div></div>
      <div className="rules-grid">{ruleItems.map((rule, index) => <article className="rule-card" key={rule.id}><div className="rule-card-head"><span className="rule-icon"><Shield size={19} /></span><span className={`status ${index === 0 ? 'status-active' : 'status-muted'}`}>{rule.status}</span></div><small>{rule.version}</small><h3>{rule.title}</h3><p>{rule.description}</p><div className="rule-specs"><div><span>PONTUAÇÃO</span><strong>{rule.points}</strong></div><div><span>BARALHO</span><strong>{rule.cards}</strong></div><div><span>CHAMADAS</span><strong>{rule.calls}</strong></div></div><button className="rule-open" onClick={() => setOpen(true)}>Ver configuração <ChevronRight size={15} /></button></article>)}</div>
      <section className="section-panel rule-principles"><div className="section-heading"><div><div className="eyebrow">PRINCÍPIOS DO MOTOR</div><h2>Regras versionadas</h2></div></div><div className="principle-grid"><div><Check size={16} /><strong>Snapshot por jogo</strong><span>Uma partida mantém as regras com que foi iniciada.</span></div><div><Check size={16} /><strong>Histórico preservado</strong><span>Alterar um regulamento não modifica jogos antigos.</span></div><div><Check size={16} /><strong>Validação no servidor</strong><span>O frontend apresenta regras; o backend decide a validade da jogada.</span></div></div></section>
      {open && <Modal title="Novo conjunto de regras" subtitle="Prévia do formulário de configuração do regulamento." onClose={() => setOpen(false)}><form className="form-stack modal-form" onSubmit={(event) => event.preventDefault()}><Notice variant="warning">O cadastro de regras só ficará ativo após a implementação dos endpoints GET/POST /rules.</Notice><label>Nome do regulamento<input placeholder="Ex.: Truco Mineiro — Copa 2027" /></label><label>Modalidade<select defaultValue="MINEIRO"><option value="MINEIRO">Truco mineiro</option></select></label><div className="form-two"><label>Pontos para vencer<input type="number" defaultValue={12} min={1} /></label><label>Cartas por jogador<input type="number" defaultValue={3} min={1} max={5} /></label></div><label>Sequência de chamadas<input defaultValue="2, 4, 6, 10, 12" /></label><button type="button" className="btn btn-primary btn-full" disabled>Salvar regulamento — backend pendente</button></form></Modal>}
    </div>
  );
}
