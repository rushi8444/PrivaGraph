import { useEffect, useState } from 'react';
import { FileTextIcon, SearchIcon, KeyIcon, LockIcon, NetworkIcon, CpuIcon } from '../Common/Icons';

const STAGES = [
    { label: 'Document ingestion', tag: 'OKF · PDF · CSV · XLSX', Icon: FileTextIcon },
    { label: 'PII detection', tag: 'LOCAL', Icon: SearchIcon },
    { label: 'Tokenization', tag: 'HMAC-SHA256', Icon: KeyIcon },
    { label: 'Encrypted vault', tag: 'AES-256-GCM', Icon: LockIcon },
    { label: 'Knowledge graph', tag: 'TOKEN-BASED', Icon: NetworkIcon },
    { label: 'Secure AI response', tag: 'RESTORED LOCALLY', Icon: CpuIcon },
];

// Illustrative sample values only.
const ENTITIES = [
    { value: 'Harold Mbeki', type: 'PERSON', token: '⟦E7_PERSON_4A2F⟧' },
    { value: 'Dana Whitfield', type: 'PERSON', token: '⟦93_PERSON_C1D0⟧' },
];

function usePrefersReducedMotion() {
    const [reduced, setReduced] = useState(false);
    useEffect(() => {
        const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
        setReduced(mq.matches);
        const onChange = (e) => setReduced(e.matches);
        mq.addEventListener('change', onChange);
        return () => mq.removeEventListener('change', onChange);
    }, []);
    return reduced;
}

export default function HeroPipeline() {
    const reduced = usePrefersReducedMotion();
    const [stage, setStage] = useState(0);
    const [paused, setPaused] = useState(false);

    useEffect(() => {
        if (reduced || paused) return undefined;
        const id = setInterval(() => setStage((s) => (s + 1) % STAGES.length), 2400);
        return () => clearInterval(id);
    }, [reduced, paused]);

    const tokenized = stage >= 2;
    const detected = stage === 1;

    return (
        <div
            className="hero-visual"
            aria-label="Illustration of PrivaGraph's tokenized retrieval flow"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
        >
            <div className="hv-glow" aria-hidden="true" />
            <svg className="hv-network" viewBox="0 0 520 560" aria-hidden="true">
                <g className="hv-lines">
                    <path d="M60 80 L190 40 L330 90 L470 50" />
                    <path d="M40 300 L120 380 L60 500" />
                    <path d="M480 280 L430 400 L490 510" />
                </g>
                {[[60, 80], [190, 40], [330, 90], [470, 50], [40, 300], [120, 380], [60, 500], [480, 280], [430, 400], [490, 510]].map(([x, y], i) => (
                    <circle key={i} className="hv-node" cx={x} cy={y} r="4" style={{ animationDelay: `${i * 0.35}s` }} />
                ))}
            </svg>

            <div className="hv-card">
                <div className="hv-topbar">
                    <div className="hv-dots"><i /><i /><i /></div>
                    <span>PRIVAGRAPH / PIPELINE</span>
                    <span className="hv-live"><i /> LOCAL</span>
                </div>

                <div className="hv-doc" aria-live="polite">
                    <span className="hv-doc-label">{tokenized ? 'WHAT THE MODEL RECEIVES' : 'SOURCE DOCUMENT'}</span>
                    <p>
                        {ENTITIES.map((e, i) => (
                            <span key={e.type + i}>
                {i === 1 && ' reports to '}
                                <span
                                    key={tokenized ? 't' : 'o'}
                                    className={`hv-entity ${detected ? 'is-detected' : ''} ${tokenized ? 'is-token' : ''}`}
                                >
                  {tokenized ? e.token : e.value}
                                    {detected && <b>{e.type}</b>}
                </span>
              </span>
                        ))}
                    </p>
                    <div className={`hv-extra ${stage >= 3 ? 'on' : ''}`}>
                        <LockIcon size={13} /><span>Originals → encrypted vault</span><b>AES-256-GCM</b>
                    </div>
                    <div className={`hv-extra edge ${stage >= 4 ? 'on' : ''}`}>
                        <NetworkIcon size={13} /><span>{ENTITIES[0].token} — REPORTS_TO → {ENTITIES[1].token}</span>
                    </div>
                    <div className={`hv-extra answer ${stage >= 5 ? 'on' : ''}`}>
                        <CpuIcon size={13} /><span>Answer restored locally: Harold Mbeki reports to Dana Whitfield</span>
                    </div>
                </div>

                <ol className="hv-rail">
                    {STAGES.map(({ label, tag, Icon }, i) => (
                        <li key={label} className={`${i === stage ? 'active' : ''} ${i < stage ? 'done' : ''}`}>
                            <button type="button" onClick={() => setStage(i)} aria-current={i === stage ? 'step' : undefined}>
                                <span className="hv-step-icon"><Icon size={15} /></span>
                                <span className="hv-step-text"><strong>{label}</strong><small>{tag}</small></span>
                            </button>
                        </li>
                    ))}
                </ol>
            </div>

            <div className="hv-float f1"><LockIcon size={13} /> tokenized context</div>
            <div className="hv-float f2"><span>✓</span> auditable flow</div>
        </div>
    );
}