import { Link } from 'react-router-dom';
import { ShieldIcon } from '../Common/Icons';

export default function PublicNavbar({ currentPage }) {
  return (
    <header className="public-auth-navbar">
      <Link className="public-auth-brand" to="/" aria-label="PrivaGraph home">
        <span className="public-auth-brand-icon"><ShieldIcon size={18} /></span>
        <span>Priva<span>Graph</span></span>
      </Link>

      <nav className="public-auth-links" aria-label="Main navigation">
        <Link to="/#platform">Platform</Link>
        <Link to="/#how-it-works">How it works</Link>
      </nav>

      <div className="public-auth-actions">
        <Link className={currentPage === 'login' ? 'active' : ''} to="/login" aria-current={currentPage === 'login' ? 'page' : undefined}>
          Sign in
        </Link>
        <Link className={`public-auth-cta ${currentPage === 'register' ? 'active' : ''}`} to="/register" aria-current={currentPage === 'register' ? 'page' : undefined}>
          Create account
        </Link>
      </div>
    </header>
  );
}
