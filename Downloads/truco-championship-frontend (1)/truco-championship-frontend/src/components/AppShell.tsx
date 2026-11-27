import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { Activity, Bell, BookOpen, ChevronDown, CircleHelp, ClipboardList, Crown, Home, LogOut, Menu, Search, Shield, Swords, Trophy, Users, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { initials, firstName } from '../lib/utils';

const navItems = [
  { to: '/', label: 'Visão geral', icon: Home, end: true },
  { to: '/tournaments', label: 'Campeonatos', icon: Trophy },
  { to: '/brackets', label: 'Chaveamentos', icon: Swords },
  { to: '/players', label: 'Jogadores', icon: Users },
  { to: '/duos', label: 'Minhas duplas', icon: Shield },
  { to: '/game/demo', label: 'Mesa digital', icon: Activity },
  { to: '/rules', label: 'Regulamento', icon: BookOpen },
  { to: '/audit', label: 'Auditoria', icon: ClipboardList },
];

export function AppShell() {
  const { user, signOut } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const current = navItems.find((item) => item.end ? location.pathname === item.to : location.pathname.startsWith(item.to));

  function logout() {
    signOut();
    navigate('/login');
  }

  return (
    <div className="app-shell">
      {mobileOpen && <button className="mobile-scrim" aria-label="Fechar menu" onClick={() => setMobileOpen(false)} />}
      <aside className={`sidebar ${mobileOpen ? 'sidebar-open' : ''}`}>
        <div className="brand-lockup">
          <div className="brand-mark"><span>♧</span><i>♦</i></div>
          <div><strong>TRUCO<span>CHAMPIONSHIP</span></strong><small>COMPETIÇÃO DE VERDADE</small></div>
          <button className="icon-button sidebar-close" onClick={() => setMobileOpen(false)} aria-label="Fechar menu"><X size={18} /></button>
        </div>
        <div className="sidebar-label">MENU PRINCIPAL</div>
        <nav className="main-nav">
          {navItems.map(({ to, label, icon: Icon, end }) => (
            <NavLink key={to} to={to} end={end} onClick={() => setMobileOpen(false)} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              <Icon size={18} strokeWidth={1.8} /><span>{label}</span>{label === 'Mesa digital' && <span className="nav-live-dot" />}
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="sidebar-promo">
            <div className="promo-crown"><Crown size={17} /></div>
            <strong>Jogue com estratégia.</strong>
            <p>Organize sua dupla e prepare-se para a próxima disputa.</p>
            <button onClick={() => navigate('/duos')}>Ver minhas duplas <span>↗</span></button>
          </div>
          <NavLink to="/profile" className="profile-mini" onClick={() => setMobileOpen(false)}>
            <div className="avatar avatar-sm">{initials(user?.nome)}</div>
            <div className="profile-mini-info"><strong>{user?.nome || 'Minha conta'}</strong><span>Meu perfil</span></div>
            <ChevronDown size={15} />
          </NavLink>
        </div>
      </aside>
      <main className="main-panel">
        <header className="topbar">
          <button className="icon-button mobile-menu" onClick={() => setMobileOpen(true)} aria-label="Abrir menu"><Menu size={21} /></button>
          <div className="breadcrumb"><span>Truco Championship</span><b>/</b><strong>{current?.label || 'Detalhes'}</strong></div>
          <div className="topbar-actions">
            <div className="top-search"><Search size={16} /><span>Competição, jogador ou dupla</span><kbd>⌘ K</kbd></div>
            <button className="icon-button notification-button" aria-label="Notificações"><Bell size={18} /><i /></button>
            <div className="top-user"><div className="avatar avatar-sm">{initials(user?.nome)}</div><div><strong>{firstName(user?.nome)}</strong><span>Jogador</span></div><button className="icon-button" onClick={logout} title="Sair"><LogOut size={17} /></button></div>
          </div>
        </header>
        <div className="page-content"><Outlet /></div>
        <footer className="app-footer"><span>© 2026 Truco Championship</span><span><CircleHelp size={13} /> Feito para quem respeita o jogo.</span></footer>
      </main>
    </div>
  );
}
