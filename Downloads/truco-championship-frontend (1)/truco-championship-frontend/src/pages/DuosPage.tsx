import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { ArrowUpRight, Crown, Edit3, Plus, Search, Shield, Users } from 'lucide-react';
import { Modal } from '../components/Modal';
import { EmptyState, Notice } from '../components/Notice';
import { useAuth } from '../context/AuthContext';
import { errorMessage, initials } from '../lib/utils';
import { participantsApi, type Duo, type Player } from '../services/participants';

export function DuosPage() {
  const { user } = useAuth();
  const [duos, setDuos] = useState<Duo[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [players, setPlayers] = useState<Player[]>([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [modal, setModal] = useState(false);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState('');
  const [name, setName] = useState('');
  const [captainId, setCaptainId] = useState('');
  const [partnerId, setPartnerId] = useState('');
  const [editingDuo, setEditingDuo] = useState<Duo | null>(null);
  const [editName, setEditName] = useState('');

  const load = useCallback(async () => {
    setLoading(true); setError('');
    try { const result = await participantsApi.duos(page, search); setDuos(result.data); setTotalPages(result.pagination.totalPages); }
    catch (err) { setError(errorMessage(err)); }
    finally { setLoading(false); }
  }, [page, search]);

  useEffect(() => { void load(); }, [load]);
  async function openCreate() {
    setFormError(''); setName(''); setCaptainId(''); setPartnerId('');
    try {
      const result = await participantsApi.players(1);
      const activePlayers = result.data.filter((player) => player.status === 'ACTIVE');
      setPlayers(activePlayers);
      const own = activePlayers.find((player) => player.usuarioId === user?.id);
      if (own) setCaptainId(own.id);
      setModal(true);
    } catch (err) { setFormError(errorMessage(err)); setModal(true); }
  }

  async function createDuo(event: FormEvent) {
    event.preventDefault(); setSaving(true); setFormError('');
    try {
      await participantsApi.createDuo({ nome: name, jogadores: [{ jogadorId: captainId, papel: 'CAPTAIN' }, { jogadorId: partnerId, papel: 'PARTNER' }] });
      setModal(false); await load();
    } catch (err) { setFormError(errorMessage(err)); }
    finally { setSaving(false); }
  }

  async function renameDuo(event: FormEvent) {
    event.preventDefault();
    if (!editingDuo) return;
    setSaving(true); setFormError('');
    try {
      await participantsApi.updateDuo(editingDuo.id, editName);
      setEditingDuo(null);
      await load();
    } catch (err) { setFormError(errorMessage(err)); }
    finally { setSaving(false); }
  }

  return (
    <div className="page-enter">
      <div className="page-title-row"><div><div className="eyebrow">PARCERIA & ESTRATÉGIA</div><h1>Minhas duplas</h1><p>Uma boa parceria faz diferença em cada mão. Organize seus times por aqui.</p></div><button className="btn btn-primary" onClick={openCreate}><Plus size={17} /> Criar dupla</button></div>
      <div className="duo-feature-banner"><div className="duo-feature-symbol"><Shield size={34} /></div><div><small>JOGO EM DUPLAS</small><h2>Dois jogadores. Uma só estratégia.</h2><p>Monte uma parceria com dois perfis ativos e esteja pronto para se inscrever nos campeonatos.</p></div><div className="duo-feature-count"><strong>{duos.length.toString().padStart(2, '0')}</strong><span>duplas nesta página</span></div></div>
      <div className="toolbar"><div className="search-box"><Search size={17} /><input value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} placeholder="Buscar nome da dupla..." /></div><span className="toolbar-caption">{duos.length} dupla(s) nesta página</span></div>
      {error && <Notice variant="warning">{error}</Notice>}
      {loading ? <div className="loading-grid">{[1,2,3].map((n) => <div className="skeleton-card" key={n} />)}</div> : duos.length ? <div className="duos-grid">{duos.map((duo) => <article className="duo-card" key={duo.id}><div className="duo-card-head"><div className="duo-crest large-crest">{initials(duo.nome)}</div><div className="duo-card-title"><span className="eyebrow">DUPLA DE TRUCO</span><h3>{duo.nome}</h3></div><span className={`status ${duo.status === 'ACTIVE' ? 'status-active' : 'status-muted'}`}>{duo.status}</span></div><div className="duo-members">{duo.jogadores?.map((member) => <div className="duo-member" key={member.jogadorId}><div className="avatar">{initials(member.apelido)}</div><div><strong>{member.apelido}</strong><span>{member.papel === 'CAPTAIN' ? <><Crown size={12} /> Capitão</> : <><Users size={12} /> Parceiro</>}</span></div></div>)}</div><div className="duo-card-foot"><span>{duo.jogadores?.length === 2 ? 'DUPLA COMPLETA' : 'COMPOSIÇÃO INCOMPLETA'}</span><span>{duo.criadaEm ? new Date(duo.criadaEm).toLocaleDateString('pt-BR') : 'CADASTRADA'}</span></div>{duo.criadorUsuarioId === user?.id && <button className="duo-edit-button" onClick={() => { setEditingDuo(duo); setEditName(duo.nome); setFormError(''); }}><Edit3 size={13} /> Renomear dupla</button>}</article>)}</div> : !error ? <EmptyState title="Sua primeira dupla começa aqui" description="Crie uma dupla com dois jogadores ativos. Você poderá usar essa composição nas inscrições dos campeonatos." action={<button className="btn btn-primary btn-small" onClick={openCreate}><Plus size={15} /> Criar primeira dupla</button>} /> : null}
      {!loading && !error && totalPages > 1 && <div className="pagination"><button className="btn btn-outline btn-small" disabled={page <= 1} onClick={() => setPage((value) => value - 1)}>Anterior</button><span>Página {page} de {totalPages}</span><button className="btn btn-outline btn-small" disabled={page >= totalPages} onClick={() => setPage((value) => value + 1)}>Próxima</button></div>}
      {modal && <Modal title="Formar uma dupla" subtitle="Escolha dois perfis ativos para compor a parceria." onClose={() => setModal(false)}><form className="form-stack modal-form" onSubmit={createDuo}>{formError && <div className="form-error">{formError}</div>}<label>Nome da dupla<input required minLength={2} maxLength={80} value={name} onChange={(e) => setName(e.target.value)} placeholder="Ex.: Os Invictos" /></label><label>Capitão<select required value={captainId} onChange={(e) => setCaptainId(e.target.value)}><option value="">Selecione o capitão</option>{players.map((player) => <option key={player.id} value={player.id}>{player.apelido} {player.usuarioId === user?.id ? '(você)' : ''}</option>)}</select></label><label>Parceiro<select required value={partnerId} onChange={(e) => setPartnerId(e.target.value)}><option value="">Selecione o parceiro</option>{players.filter((player) => player.id !== captainId).map((player) => <option key={player.id} value={player.id}>{player.apelido}</option>)}</select></label><div className="helper-note">A API exige dois jogadores diferentes, ambos com perfil ativo. O criador da dupla será sua conta atual.</div><button className="btn btn-primary btn-full" disabled={saving || !captainId || !partnerId}>{saving ? 'Criando...' : 'Criar dupla'} <ArrowUpRight size={16} /></button></form></Modal>}
      {editingDuo && <Modal title="Renomear dupla" subtitle="Somente o criador da dupla pode alterar seu nome." onClose={() => setEditingDuo(null)}><form className="form-stack modal-form" onSubmit={renameDuo}>{formError && <div className="form-error">{formError}</div>}<label>Novo nome<input required minLength={2} maxLength={80} value={editName} onChange={(e) => setEditName(e.target.value)} /></label><button className="btn btn-primary btn-full" disabled={saving}>{saving ? 'Salvando...' : 'Salvar nome'} <ArrowUpRight size={16} /></button></form></Modal>}
    </div>
  );
}
