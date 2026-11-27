import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { MapPin, Plus, Search, ShieldCheck, X } from 'lucide-react';
import { Modal } from '../components/Modal';
import { EmptyState, Notice } from '../components/Notice';
import { useAuth } from '../context/AuthContext';
import { errorMessage, initials } from '../lib/utils';
import { participantsApi, type Player } from '../services/participants';

export function PlayersPage() {
  const { token } = useAuth();
  const [players, setPlayers] = useState<Player[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [myPlayer, setMyPlayer] = useState<Player | null>(null);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [modal, setModal] = useState(false);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState('');
  const [form, setForm] = useState({ apelido: '', cidade: '', estado: '', fotoUrl: '' });

  const load = useCallback(async () => {
    setLoading(true); setError('');
    try {
      const result = await participantsApi.players(page, search);
      setPlayers(result.data);
      setTotalPages(result.pagination.totalPages);
    } catch (err) { setError(errorMessage(err)); }
    finally { setLoading(false); }
  }, [page, search]);

  useEffect(() => { void load(); }, [load]);
  useEffect(() => { if (token) participantsApi.myPlayer().then(({ player }) => setMyPlayer(player)).catch(() => setMyPlayer(null)); }, [token]);

  async function createProfile(event: FormEvent) {
    event.preventDefault(); setSaving(true); setFormError('');
    try {
      const result = await participantsApi.createPlayer({ apelido: form.apelido, cidade: form.cidade || undefined, estado: form.estado || undefined, fotoUrl: form.fotoUrl || undefined });
      setMyPlayer(result.player); setModal(false); setForm({ apelido: '', cidade: '', estado: '', fotoUrl: '' }); await load();
    } catch (err) { setFormError(errorMessage(err)); }
    finally { setSaving(false); }
  }

  return (
    <div className="page-enter">
      <div className="page-title-row"><div><div className="eyebrow">COMUNIDADE</div><h1>Jogadores</h1><p>Conheça os competidores e mantenha seu perfil pronto para a próxima rodada.</p></div>{!myPlayer && <button className="btn btn-primary" onClick={() => setModal(true)}><Plus size={17} /> Criar meu perfil</button>}</div>
      {myPlayer && <div className="my-profile-strip"><div className="avatar avatar-lg">{initials(myPlayer.apelido)}</div><div className="my-profile-text"><small>SEU PERFIL DE JOGADOR</small><strong>{myPlayer.apelido}</strong><span>{[myPlayer.cidade, myPlayer.estado].filter(Boolean).join(' · ') || 'Localização não informada'}</span></div><span className="status status-active"><ShieldCheck size={13} /> {myPlayer.status}</span></div>}
      <div className="toolbar"><div className="search-box"><Search size={17} /><input value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} placeholder="Buscar pelo apelido..." /><kbd>⌕</kbd></div><span className="toolbar-caption">{players.length} jogador(es) nesta página</span></div>
      {error && <Notice variant="warning">{error}</Notice>}
      {loading ? <div className="loading-grid">{[1,2,3,4].map((n) => <div className="skeleton-card" key={n} />)}</div> : players.length ? <div className="players-grid">{players.map((player, index) => <article className="player-card" key={player.id}><div className={`player-card-top player-tone-${index % 4}`}><div className="avatar avatar-xl">{initials(player.apelido)}</div><span className="player-number">#{String(index + 1).padStart(2, '0')}</span><div className="player-watermark">♧</div></div><div className="player-card-body"><div className="player-name-line"><h3>{player.apelido}</h3><span className={`tiny-status ${player.status === 'ACTIVE' ? 'is-active' : ''}`} /></div><p><MapPin size={13} /> {[player.cidade, player.estado].filter(Boolean).join(' · ') || 'Localização não informada'}</p><div className="player-card-foot"><span>TRUCO MINEIRO</span><span className="player-tag">JOGADOR</span></div></div></article>)}</div> : !error ? <EmptyState title="Nenhum jogador encontrado" description={search ? 'Tente outro apelido ou limpe a busca.' : 'Os perfis de jogadores aparecerão aqui assim que forem cadastrados.'} action={search ? <button className="btn btn-outline btn-small" onClick={() => { setSearch(''); setPage(1); }}>Limpar busca <X size={14} /></button> : undefined} /> : null}
      {!loading && !error && totalPages > 1 && <div className="pagination"><button className="btn btn-outline btn-small" disabled={page <= 1} onClick={() => setPage((value) => value - 1)}>Anterior</button><span>Página {page} de {totalPages}</span><button className="btn btn-outline btn-small" disabled={page >= totalPages} onClick={() => setPage((value) => value + 1)}>Próxima</button></div>}
      {modal && <Modal title="Criar perfil de jogador" subtitle="Seu perfil esportivo será vinculado à sua conta." onClose={() => setModal(false)}><form className="form-stack modal-form" onSubmit={createProfile}>{formError && <div className="form-error">{formError}</div>}<label>Apelido<input required minLength={2} maxLength={60} value={form.apelido} onChange={(e) => setForm({ ...form, apelido: e.target.value })} placeholder="Seu nome na mesa" /></label><div className="form-two"><label>Cidade<input maxLength={100} value={form.cidade} onChange={(e) => setForm({ ...form, cidade: e.target.value })} placeholder="Ex.: Uberlândia" /></label><label>Estado<input maxLength={2} value={form.estado} onChange={(e) => setForm({ ...form, estado: e.target.value.toUpperCase() })} placeholder="MG" /></label></div><label>URL da foto <span className="optional-label">OPCIONAL</span><input type="url" maxLength={2048} value={form.fotoUrl} onChange={(e) => setForm({ ...form, fotoUrl: e.target.value })} placeholder="https://..." /></label><button className="btn btn-primary btn-full" disabled={saving}>{saving ? 'Salvando...' : 'Criar perfil'} <Plus size={16} /></button></form></Modal>}
    </div>
  );
}
