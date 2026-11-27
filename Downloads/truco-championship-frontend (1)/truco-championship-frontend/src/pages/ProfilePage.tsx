import { useEffect, useState, type FormEvent } from 'react';
import { CalendarDays, CheckCircle2, Mail, Save, ShieldCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { api } from '../lib/api';
import { participantsApi, type Player } from '../services/participants';
import { errorMessage, formatDate, initials } from '../lib/utils';
import { Notice } from '../components/Notice';

export function ProfilePage() {
  const { user, refreshUser } = useAuth();
  const [player, setPlayer] = useState<Player | null>(null);
  const [nome, setNome] = useState(user?.nome || '');
  const [apelido, setApelido] = useState('');
  const [cidade, setCidade] = useState('');
  const [estado, setEstado] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    participantsApi.myPlayer().then(({ player: value }) => { setPlayer(value); setApelido(value.apelido); setCidade(value.cidade || ''); setEstado(value.estado || ''); }).catch(() => setPlayer(null)).finally(() => setLoading(false));
  }, []);

  async function save(event: FormEvent) {
    event.preventDefault(); setSaving(true); setError(''); setNotice('');
    try {
      if (nome.trim() !== user?.nome) await api('/users/me', { method: 'PATCH', body: JSON.stringify({ nome }) });
      if (player) {
        const result = await participantsApi.updatePlayer({ apelido, cidade: cidade || null, estado: estado || null });
        setPlayer(result.player);
      }
      await refreshUser(); setNotice('Perfil atualizado com sucesso.');
    } catch (err) { setError(errorMessage(err)); }
    finally { setSaving(false); }
  }

  return (
    <div className="page-enter">
      <div className="page-title-row"><div><div className="eyebrow">SUA CONTA</div><h1>Meu perfil</h1><p>Gerencie suas informações pessoais e seu perfil esportivo.</p></div></div>
      {notice && <Notice variant="success">{notice}</Notice>}{error && <Notice variant="warning">{error}</Notice>}
      <div className="profile-layout"><aside className="profile-identity section-panel"><div className="profile-avatar-large">{initials(user?.nome)}</div><h2>{user?.nome}</h2><span>{user?.email}</span><div className="identity-status"><CheckCircle2 size={14} /> CONTA {user?.status || 'ATIVA'}</div><div className="identity-meta"><span><CalendarDays size={14} /> Desde {formatDate(user?.criadoEm)}</span><span><ShieldCheck size={14} /> Truco Championship</span></div></aside>
        <section className="section-panel profile-form-panel"><div className="section-heading"><div><div className="eyebrow">DADOS CADASTRAIS</div><h2>Informações da conta</h2></div></div><form className="form-stack" onSubmit={save}><label>Nome completo<input value={nome} onChange={(e) => setNome(e.target.value)} required minLength={2} maxLength={120} /></label><label>E-mail<div className="input-icon"><Mail size={16} /><input value={user?.email || ''} disabled /></div></label><div className="profile-section-separator"><span>PERFIL ESPORTIVO</span></div>{loading ? <p className="muted">Carregando perfil esportivo...</p> : player ? <><label>Apelido na mesa<input value={apelido} onChange={(e) => setApelido(e.target.value)} required minLength={2} maxLength={60} /></label><div className="form-two"><label>Cidade<input value={cidade} onChange={(e) => setCidade(e.target.value)} maxLength={100} /></label><label>Estado<input value={estado} onChange={(e) => setEstado(e.target.value.toUpperCase())} maxLength={2} /></label></div></> : <Notice variant="info">Você ainda não criou seu perfil esportivo. Acesse Jogadores para criar seu apelido e localização.</Notice>}<div className="form-actions"><span>As alterações são salvas na sua conta e no perfil de jogador.</span><button className="btn btn-primary" disabled={saving}>{saving ? 'Salvando...' : 'Salvar alterações'} <Save size={15} /></button></div></form></section></div>
    </div>
  );
}
