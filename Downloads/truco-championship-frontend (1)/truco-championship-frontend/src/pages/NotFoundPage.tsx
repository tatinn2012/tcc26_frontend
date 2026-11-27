import { ArrowLeft, Home } from 'lucide-react';
import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return <div className="not-found"><div className="not-found-mark">404</div><div className="eyebrow">ESSA CARTA NÃO ESTÁ NA MESA</div><h1>O caminho não foi encontrado.</h1><p>A página que você tentou acessar não existe ou foi movida.</p><Link to="/" className="btn btn-primary"><Home size={16} /> Voltar ao início</Link><button className="btn btn-ghost" onClick={() => window.history.back()}><ArrowLeft size={16} /> Voltar uma página</button></div>;
}
