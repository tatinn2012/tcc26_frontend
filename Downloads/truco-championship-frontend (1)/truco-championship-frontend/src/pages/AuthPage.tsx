import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Eye, EyeOff, ShieldCheck, Spade, Trophy } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { errorMessage } from '../lib/utils';

export function AuthPage({ mode }: { mode: 'login' | 'register' }) {
  const isRegister = mode === 'register';
  const { signIn, signUp } = useAuth();
  const navigate = useNavigate();
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function submit(event: FormEvent) {
    event.preventDefault();
    setError('');
    setLoading(true);
    try {
      if (isRegister) await signUp(nome, email, senha);
      else await signIn(email, senha);
      navigate('/');
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-left">
        <div className="auth-brand"><div className="brand-mark"><span>♧</span><i>♦</i></div><strong>TRUCO<span>CHAMPIONSHIP</span></strong></div>
        <div className="auth-copy">
          <div className="eyebrow eyebrow-light"><span /> O jogo é sério. A disputa também.</div>
          <h1>Tradição na mesa.<br /><em>Grandeza no placar.</em></h1>
          <p>Organize suas duplas, acompanhe campeonatos e viva o truco mineiro em uma plataforma feita para competir.</p>
          <div className="auth-points"><span><Trophy size={16} /> Torneios organizados</span><span><ShieldCheck size={16} /> Duplas e jogadores</span><span><Spade size={16} /> Truco mineiro</span></div>
        </div>
        <div className="auth-deck" aria-hidden="true"><div className="playing-card card-back-one"><b>♣</b><small>TC</small></div><div className="playing-card card-back-two"><b className="red-suit">♦</b><small>TRUCO</small></div><div className="auth-orbit">♠</div></div>
        <div className="auth-left-foot"><span>DESDE A PRIMEIRA MÃO.</span><span>BRASIL · TRUCO MINEIRO</span></div>
      </div>
      <div className="auth-right">
        <div className="auth-mobile-brand"><div className="brand-mark"><span>♧</span><i>♦</i></div><strong>TRUCO CHAMPIONSHIP</strong></div>
        <div className="auth-form-wrap">
          <div className="auth-form-kicker">{isRegister ? 'COMECE SUA JORNADA' : 'BEM-VINDO DE VOLTA'}</div>
          <h2>{isRegister ? 'Crie sua conta.' : 'Entre na partida.'}</h2>
          <p className="muted">{isRegister ? 'Seu próximo campeonato começa por aqui.' : 'A mesa está esperando por você.'}</p>
          {error && <div className="form-error">{error}</div>}
          <form onSubmit={submit} className="form-stack">
            {isRegister && <label>Nome completo<input required minLength={2} maxLength={120} value={nome} onChange={(e) => setNome(e.target.value)} placeholder="Como podemos te chamar?" autoComplete="name" /></label>}
            <label>E-mail<input required type="email" maxLength={255} value={email} onChange={(e) => setEmail(e.target.value)} placeholder="voce@email.com" autoComplete="email" /></label>
            <label>Senha<div className="password-field"><input required minLength={isRegister ? 8 : 1} maxLength={72} type={showPassword ? 'text' : 'password'} value={senha} onChange={(e) => setSenha(e.target.value)} placeholder={isRegister ? 'No mínimo 8 caracteres' : 'Digite sua senha'} autoComplete={isRegister ? 'new-password' : 'current-password'} /><button type="button" onClick={() => setShowPassword(!showPassword)} aria-label="Mostrar senha">{showPassword ? <EyeOff size={17} /> : <Eye size={17} />}</button></div></label>
            <button className="btn btn-primary btn-full btn-large" disabled={loading}>{loading ? 'Aguarde...' : isRegister ? 'Criar minha conta' : 'Entrar na plataforma'} <ArrowRight size={17} /></button>
          </form>
          <div className="auth-switch">{isRegister ? 'Já tem uma conta?' : 'Ainda não tem conta?'} <Link to={isRegister ? '/login' : '/register'}>{isRegister ? 'Entrar' : 'Criar conta'}</Link></div>
          <div className="auth-legal">Ao continuar, você concorda em utilizar a plataforma respeitando as regras de cada competição.</div>
        </div>
        <div className="auth-right-foot"><span>TRUCO CHAMPIONSHIP</span><span>PLATAFORMA DE COMPETIÇÃO</span></div>
      </div>
    </div>
  );
}
