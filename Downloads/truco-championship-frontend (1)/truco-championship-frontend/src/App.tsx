import { Navigate, Route, Routes, Outlet } from 'react-router-dom';
import type { ReactNode } from 'react';
import { useAuth } from './context/AuthContext';
import { AppShell } from './components/AppShell';
import { AuthPage } from './pages/AuthPage';
import { DashboardPage } from './pages/DashboardPage';
import { PlayersPage } from './pages/PlayersPage';
import { DuosPage } from './pages/DuosPage';
import { TournamentsPage } from './pages/TournamentsPage';
import { TournamentDetailPage } from './pages/TournamentDetailPage';
import { BracketPage } from './pages/BracketPage';
import { GameRoomPage } from './pages/GameRoomPage';
import { ProfilePage } from './pages/ProfilePage';
import { RulesPage } from './pages/RulesPage';
import { AuditPage } from './pages/AuditPage';
import { NotFoundPage } from './pages/NotFoundPage';

function ProtectedLayout() {
  const { user, loading } = useAuth();
  if (loading) return <div className="app-loading"><div className="loading-brand">♧</div><span>Preparando sua mesa...</span></div>;
  if (!user) return <Navigate to="/login" replace />;
  return <AppShell />;
}

function GuestOnly({ children }: { children: ReactNode }) {
  const { user, loading } = useAuth();
  if (loading) return <div className="app-loading"><div className="loading-brand">♧</div><span>Preparando sua mesa...</span></div>;
  return user ? <Navigate to="/" replace /> : children;
}

function ProtectedRoutes() {
  return <><Outlet /></>;
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<GuestOnly><AuthPage mode="login" /></GuestOnly>} />
      <Route path="/register" element={<GuestOnly><AuthPage mode="register" /></GuestOnly>} />
      <Route element={<ProtectedLayout />}>
        <Route element={<ProtectedRoutes />}>
          <Route index element={<DashboardPage />} />
          <Route path="players" element={<PlayersPage />} />
          <Route path="duos" element={<DuosPage />} />
          <Route path="tournaments" element={<TournamentsPage />} />
          <Route path="tournaments/:id" element={<TournamentDetailPage />} />
          <Route path="brackets" element={<BracketPage />} />
          <Route path="game/:id" element={<GameRoomPage />} />
          <Route path="profile" element={<ProfilePage />} />
          <Route path="rules" element={<RulesPage />} />
          <Route path="audit" element={<AuditPage />} />
        </Route>
      </Route>
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
