import { useLocation } from 'react-router-dom';
import { LockIcon, ShieldIcon, SidebarToggleIcon } from '../Common/Icons';
import { useChat } from '../../context/ChatContext';

const pageTitles = {
  '/query': 'Privacy-Preserving Query Engine',
  '/documents': 'Document Management & Ingestion',
  '/audit': 'Cryptographic Security Ledger',
};

export default function TopBar() {
  const { pathname } = useLocation();
  const { toggleSidebar } = useChat();
  const currentTitle = pageTitles[pathname] || 'Enterprise Console';

  return (
    <header className="topbar">
      <button type="button" className="topbar-mobile-menu" onClick={toggleSidebar} aria-label="Open navigation" title="Open navigation">
        <SidebarToggleIcon size={18} />
      </button>
      <div className="topbar-breadcrumbs">
        <span className="topbar-breadcrumb-root">PrivaGraph</span>
        <span className="topbar-breadcrumb-sep">/</span>
        <span className="topbar-breadcrumb-current">{currentTitle}</span>
      </div>

      <div className="topbar-status-group">
        <div className="topbar-status-chip">
          <LockIcon size={12} />
          <span>AES-256-GCM Vault</span>
        </div>
        <div className="topbar-status-chip">
          <ShieldIcon size={12} />
          <span>Zero-PII Cloud Boundary</span>
        </div>
      </div>
    </header>
  );
}
