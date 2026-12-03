import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRightIcon, LockIcon, NetworkIcon, ShieldIcon,
  SearchIcon, KeyIcon, CpuIcon, AuditIcon, CheckCircleIcon,
} from '../components/Common/Icons';
import HeroPipeline from '../components/Landing/HeroPipeline';
import TokenizationDemo from '../components/Landing/TokenizationDemo';
import DashboardPreview from '../components/Landing/DashboardPreview';
import useReveal from '../components/Landing/useReveal';
import './LandingPage.css';

function BrandMark() {
  return (
      <span className="landing-brand-mark" aria-hidden="true">
      <ShieldIcon size={19} />
      <span className="brand-spark" />
    </span>
  );
}

function ArrowLink({ to, children, className = '' }) {
  return (
      <Link className={className} to={to}>
        {children}<ArrowRightIcon size={16} />
      </Link>
  );
}

const features = [
  { icon: <SearchIcon size={20} />, title: 'Smart PII Detection', tag: 'LOCAL DETECTION', body: 'Detect configured entities locally before any context is sent to a language model.' },
  { icon: <KeyIcon size={20} />, title: 'Secure Tokenization', tag: 'HMAC-SHA256', body: 'Replace recognized values with keyed tokens, so the same value maps to the same token across documents and queries.' },
  { icon: <LockIcon size={20} />, title: 'Encrypted Vault', tag: 'AES-256-GCM', body: 'Keep originals in an encrypted vault for local reconstruction.' },
  { icon: <NetworkIcon size={20} />, title: 'Knowledge Graph', tag: 'GRAPH + PASSAGES', body: 'Build a token-based knowledge graph and retrieve connected facts alongside relevant, tokenized document passages.' },
  { icon: <CpuIcon size={20} />, title: 'Secure AI Integration', tag: 'SCREENED CONTEXT', body: 'Screen retrieved context, generate an answer, and restore known tokens locally.' },
  { icon: <AuditIcon size={20} />, title: 'Tamper-Evident Audit Trail', tag: 'HASH-CHAINED', body: 'Each audit entry carries a hash of the previous one, so changes to the log can be detected.' },
];

const steps = [
  { title: 'Ingest', body: 'Ingest OKF Markdown, PDF, CSV, and XLSX files. Row-aware parsing helps keep table properties attached to their records.', state: 'LOCAL' },
  { title: 'Detect & tokenize', body: 'Detect configured entities and tokenize recognized values locally. Originals go to the encrypted vault.', state: 'LOCAL' },
  { title: 'Build the graph', body: 'Build a token-based knowledge graph so relationships stay useful without exposing raw values.', state: 'TOKENIZED' },
  { title: 'Retrieve evidence', body: 'Combine graph relationships with relevant passages from your selected documents.', state: 'SCOPED' },
  { title: 'Generate & restore', body: 'Screen retrieved context, generate an answer, and restore known tokens locally.', state: 'TRACEABLE' },
];

const security = [
  { big: 'AES-256-GCM', title: 'Authenticated encryption', body: 'Vault values are encrypted with a random nonce per value; tampered ciphertext fails authentication on decrypt.' },
  { big: 'HMAC-SHA256', title: 'Deterministic keyed tokens', body: 'Tokens are derived from a secret key, so they are consistent but not reversible without the vault.' },
  { big: 'OWASP', title: 'Prompt injection screening', body: 'Retrieved context is scanned for instruction overrides, role hijacking, exfiltration and vault probing patterns aligned with the OWASP LLM Top 10.' },
  { big: 'Audit log', title: 'Append-only, hash-chained', body: 'Entries link to the previous entry’s SHA-256 hash, and chain integrity can be verified.' },
];

export default function LandingPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useReveal();

  useEffect(() => {
    const root = document.documentElement;
    const prev = root.style.scrollBehavior;
    root.style.scrollBehavior = 'smooth';
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { root.style.scrollBehavior = prev; window.removeEventListener('scroll', onScroll); };
  }, []);

  const close = () => setMenuOpen(false);

  return (
      <div className="landing-page" id="top">
        <header className={`landing-header ${scrolled ? 'is-scrolled' : ''}`}>
          <div className="landing-header-inner">
            <Link className="landing-brand" to="/" aria-label="PrivaGraph home"><BrandMark /><span>priva<span>graph</span></span></Link>
            <button type="button" className="landing-menu-btn" aria-label="Toggle menu" aria-expanded={menuOpen} aria-controls="landing-menu" onClick={() => setMenuOpen((o) => !o)}>
              <span /><span /><span />
            </button>
            <div id="landing-menu" className={`landing-menu ${menuOpen ? 'open' : ''}`}>
              <nav className="landing-nav" aria-label="Main navigation">
                <a href="#top" onClick={close}>Home</a>
                <a href="#platform" onClick={close}>Features</a>
                <a href="#how-it-works" onClick={close}>How It Works</a>
                <Link to="/how-it-works" onClick={close}>Architecture</Link>
              </nav>
              <div className="landing-nav-actions">
                <Link className="landing-signin" to="/login" onClick={close}>Sign In</Link>
                <Link className="landing-nav-cta" to="/register" onClick={close}>Get Started <ArrowRightIcon size={15} /></Link>
              </div>
            </div>
          </div>
        </header>

        <main>
          <section className="landing-hero">
            <div className="hero-copy">
              <div className="hero-eyebrow"><span /> PRIVATE KNOWLEDGE. USEFUL ANSWERS.</div>
              <h1>Ask your data.<br /><em>Keep control</em> of what leaves.</h1>
              <p className="hero-description">PrivaGraph adds a local privacy layer to document question answering—so detected sensitive values can be tokenized before context reaches a language model.</p>
              <div className="hero-actions">
                <ArrowLink to="/register" className="hero-primary">Explore PrivaGraph</ArrowLink>
                <a href="#how-it-works" className="hero-secondary">See how it works <span>↓</span></a>
              </div>
              <div className="hero-assurance"><LockIcon size={14} /><span>Local detection</span><i /><span>Tokenized retrieval</span><i /><span>Local reconstruction</span></div>
            </div>
            <HeroPipeline />
            <div className="hero-bottom-line"><span>01 / PRIVATE RAG WORKSPACE</span><span>BUILT FOR DOCUMENTS WITH CONTEXT</span></div>
          </section>

          <section className="landing-demo" id="demo">
            <div className="section-heading reveal">
              <div><span className="section-kicker">SEE THE TRANSFORMATION</span><h2>What the model sees<br />is not what you wrote.</h2></div>
              <p>Type or paste text and switch views to compare the original, the tokenized context, and the locally restored answer.</p>
            </div>
            <div className="reveal"><TokenizationDemo /></div>
          </section>

          <section className="landing-platform" id="platform">
            <div className="section-heading reveal">
              <div><span className="section-kicker">A BETTER BOUNDARY FOR RAG</span><h2>Structure stays useful.<br />Sensitive values stay closer.</h2></div>
              <p>PrivaGraph connects local protection, structured retrieval, and language-model generation in one inspectable workflow.</p>
            </div>
            <div className="capability-grid">
              {features.map((item, i) => (
                  <article className="capability-card reveal" style={{ '--i': i }} key={item.title}>
                    <div className="capability-top"><span className="capability-icon">{item.icon}</span><span>{String(i + 1).padStart(2, '0')}</span></div>
                    <h3>{item.title}</h3>
                    <p>{item.body}</p>
                    <div className="capability-tag"><i />{item.tag}</div>
                  </article>
              ))}
            </div>
          </section>

          <section className="landing-workflow" id="how-it-works">
            <div className="workflow-intro reveal">
              <span className="section-kicker">THE FLOW</span>
              <h2>From source file<br />to grounded response.</h2>
              <p>One pipeline with a clear local boundary around sensitive values.</p>
              <Link to="/how-it-works" className="workflow-link">Explore the architecture <ArrowRightIcon size={15} /></Link>
            </div>
            <ol className="workflow-steps reveal">
              {steps.map((s, i) => (
                  <li className="workflow-step" style={{ '--i': i }} key={s.title}>
                    <span className="step-number">{String(i + 1).padStart(2, '0')}</span>
                    <div><h3>{s.title}</h3><p>{s.body}</p></div>
                    <span className="step-state">{s.state}</span>
                  </li>
              ))}
            </ol>
          </section>

          <section className="landing-dashboard">
            <div className="section-heading reveal">
              <div><span className="section-kicker">INSIDE THE WORKSPACE</span><h2>Upload. Ask. Inspect.</h2></div>
              <p>Start with a document. Ask a question. Inspect the evidence.</p>
            </div>
            <DashboardPreview />
          </section>

          <section className="landing-security" id="security">
            <div className="section-heading reveal">
              <div><span className="section-kicker">SECURITY HIGHLIGHTS</span><h2>Built on standard,<br />inspectable primitives.</h2></div>
              <p>Controls reduce risk; they are not a substitute for your own security review and key management.</p>
            </div>
            <div className="security-grid">
              {security.map((s, i) => (
                  <article className="security-card reveal" style={{ '--i': i }} key={s.big}>
                    <CheckCircleIcon size={16} />
                    <strong>{s.big}</strong>
                    <h3>{s.title}</h3>
                    <p>{s.body}</p>
                  </article>
              ))}
            </div>
          </section>

          <section className="landing-cta reveal">
            <div className="cta-icon"><ShieldIcon size={23} /></div>
            <div><span className="section-kicker">YOUR DOCUMENTS, YOUR BOUNDARY</span><h2>Make private knowledge easier to use.</h2><p>Start with a document. Ask a question. Inspect the evidence.</p></div>
            <ArrowLink to="/register" className="cta-button">Create your workspace</ArrowLink>
          </section>
        </main>

        <footer className="landing-footer">
          <div className="footer-main">
            <div className="footer-about">
              <Link className="landing-brand footer-brand" to="/" aria-label="PrivaGraph home"><BrandMark /><span>priva<span>graph</span></span></Link>
              <p>Private, evidence-grounded answers from the documents your team already uses.</p>
              <span className="footer-local-note"><LockIcon size={13} /> Local-first privacy workflow</span>
            </div>
            <nav className="footer-column" aria-label="Product links">
              <h2>Product</h2>
              <a href="#platform">Features</a>
              <a href="#how-it-works">How it works</a>
              <Link to="/how-it-works">Architecture</Link>
            </nav>
            <nav className="footer-column" aria-label="Account links">
              <h2>Get started</h2>
              <Link to="/register">Create an account</Link>
              <Link to="/login">Sign in</Link>
            </nav>
            <div className="footer-note">
              <span className="footer-note-label">BUILT AROUND YOUR DATA</span>
              <p>Inspect the evidence. Keep sensitive values within your configured privacy boundary.</p>
              <a href="#how-it-works">Explore the workflow <ArrowRightIcon size={14} /></a>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} PrivaGraph</span>
            <span>Privacy-aware knowledge retrieval</span>
            <a href="#top" onClick={(event) => { event.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>Back to top ↑</a>
          </div>
        </footer>
      </div>
  );
}