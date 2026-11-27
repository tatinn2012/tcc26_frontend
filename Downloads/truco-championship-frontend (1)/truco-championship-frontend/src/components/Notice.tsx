import { Info, AlertTriangle, CheckCircle2 } from 'lucide-react';
import type { ReactNode } from 'react';

export function Notice({ children, variant = 'info' }: { children: string; variant?: 'info' | 'warning' | 'success' }) {
  const Icon = variant === 'warning' ? AlertTriangle : variant === 'success' ? CheckCircle2 : Info;
  return <div className={`notice notice-${variant}`}><Icon size={17} /><span>{children}</span></div>;
}

export function EmptyState({ title, description, action }: { title: string; description: string; action?: ReactNode }) {
  return <div className="empty-state"><div className="empty-mark">♧</div><h3>{title}</h3><p>{description}</p>{action}</div>;
}
