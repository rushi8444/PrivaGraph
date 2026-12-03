import { Link } from 'react-router-dom';
import { ArrowRightIcon, LockIcon, NetworkIcon, ShieldIcon, FileTextIcon } from '../components/Common/Icons';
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

function ProductPreview() {
  return (
    <div className="landing-preview-wrap" aria-label="Illustration of PrivaGraph's tokenized retrieval flow">
      <div className="preview-orbit orbit-one" />
      <div className="preview-orbit orbit-two" />
      <div className="preview-card">
        <div className="preview-topbar">
          <div className="preview-dots"><i /><i /><i /></div>
          <span>PRIVAGRAPH / QUERY</span>
          <span className="preview-online"><i /> LOCAL</span>
        </div>
        <div className="preview-question">
          <span className="preview-label">YOUR QUESTION</span>
          <p>How are these records connected?</p>
        </div>
        <div className="preview-flow">
          <div className="preview-node node-person"><span className="node-icon">P</span><div><small>PERSON</small><strong>⟦E7_PERSON_4A2F⟧</strong></div></div>
          <div className="preview-edge"><span>REPORTS_TO</span><i /></div>
          <div className="preview-node node-person"><span className="node-icon">P</span><div><small>PERSON</small><strong>⟦E7_PERSON_93C1⟧</strong></div></div>
        </div>
        <div className="preview-boundary">
          <div className="boundary-line"><span>LOCAL TRUST BOUNDARY</span><i /></div>
          <div className="preview-vault"><LockIcon size={15} /><span>Encrypted value vault</span><b>AES-GCM</b></div>
        </div>
        <div className="preview-response">
          <span className="response-check">✓</span>
          <div><strong>Evidence retrieved</strong><small>Graph facts + matching passages</small></div>
          <span className="response-count">2 SOURCES</span>
        </div>
      </div>
      <div className="preview-float float-token"><span>↗</span> tokenized context</div>
      <div className="preview-float float-audit"><ShieldIcon size={13} /> auditable flow</div>
    </div>
  );
}

const capabilities = [
  {
    icon: <LockIcon size={19} />,
    number: '01',
    title: 'Protect sensitive values',
    body: 'Detect configured entities locally, replace them with keyed tokens, and keep originals in an encrypted vault for local reconstruction.',
    tag: 'LOCAL TOKENIZATION',
  },
  {
    icon: <NetworkIcon size={20} />,
    number: '02',
    title: 'Keep relationships useful',
    body: 'Build a token-based knowledge graph and retrieve connected facts alongside relevant, tokenized document passages.',
    tag: 'GRAPH + PASSAGES',
  },
  {
    icon: <FileTextIcon size={19} />,
    number: '03',
    title: 'Bring your documents',
    body: 'Ingest OKF Markdown, PDF, CSV, and XLSX files. Row-aware parsing helps keep table properties attached to their records.',
    tag: 'MULTI-FORMAT',
  },
];

export default function LandingPage() {
  return (
    <div className="landing-page" id="top">
      <header className="landing-header">
        <Link className="landing-brand" to="/" aria-label="PrivaGraph home">
          <BrandMark /><span>priva<span>graph</span></span>
        </Link>
        <nav className="landing-nav" aria-label="Main navigation">
          <a href="#platform">Platform</a>
          <a href="#how-it-works">How it works</a>
          <Link to="/how-it-works">Architecture</Link>
        </nav>
        <div className="landing-nav-actions">
          <Link className="landing-signin" to="/login">Sign in</Link>
          <Link className="landing-nav-cta" to="/register">Get started <ArrowRightIcon size={15} /></Link>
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
          <ProductPreview />
          <div className="hero-bottom-line"><span>01 / PRIVATE RAG WORKSPACE</span><span>BUILT FOR DOCUMENTS WITH CONTEXT</span></div>
        </section>

        <section className="landing-platform" id="platform">
          <div className="section-heading">
            <div><span className="section-kicker">A BETTER BOUNDARY FOR RAG</span><h2>Structure stays useful.<br />Sensitive values stay closer.</h2></div>
            <p>PrivaGraph connects local protection, structured retrieval, and language-model generation in one inspectable workflow.</p>
          </div>
          <div className="capability-grid">
            {capabilities.map((item) => (
              <article className="capability-card" key={item.number}>
                <div className="capability-top"><span className="capability-icon">{item.icon}</span><span>{item.number}</span></div>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
                <div className="capability-tag"><i />{item.tag}</div>
              </article>
            ))}
          </div>
        </section>

        <section className="landing-workflow" id="how-it-works">
          <div className="workflow-intro">
            <span className="section-kicker">THE FLOW</span>
            <h2>From source file<br />to grounded response.</h2>
            <p>One pipeline with a clear local boundary around sensitive values.</p>
            <Link to="/how-it-works" className="workflow-link">Explore the architecture <ArrowRightIcon size={15} /></Link>
          </div>
          <div className="workflow-steps">
            <div className="workflow-step"><span className="step-number">01</span><div><h3>Ingest & protect</h3><p>Parse documents, detect configured entities, and tokenize recognized values locally.</p></div><span className="step-state">LOCAL</span></div>
            <div className="workflow-step"><span className="step-number">02</span><div><h3>Retrieve evidence</h3><p>Combine graph relationships with relevant passages from your selected documents.</p></div><span className="step-state">SCOPED</span></div>
            <div className="workflow-step"><span className="step-number">03</span><div><h3>Generate & restore</h3><p>Screen retrieved context, generate an answer, and restore known tokens locally.</p></div><span className="step-state">TRACEABLE</span></div>
          </div>
        </section>

        <section className="landing-cta">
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
            <a href="#platform">Platform</a>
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
