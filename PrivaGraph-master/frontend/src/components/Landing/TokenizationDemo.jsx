import { useEffect, useMemo, useState } from 'react';
import { LockIcon } from '../Common/Icons';

const SAMPLE = 'Harold Mbeki reports to Dana Whitfield. Contact harold.mbeki@acme.com or 555-201-3344. SSN 123-45-6789.';

// Mirrors the kinds of patterns the backend detector uses (SSN, email, phone, person-like names).
const PATTERNS = [
    { type: 'US_SSN', re: /\b\d{3}-\d{2}-\d{4}\b/g },
    { type: 'EMAIL_ADDRESS', re: /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/g },
    { type: 'PHONE_NUMBER', re: /\b\(?\d{3}\)?[-.\s]\d{3}[-.\s]\d{4}\b/g },
    { type: 'PERSON', re: /\b[A-Z][a-z]+ [A-Z][a-z]+(?:-[A-Za-z]+)?\b/g },
];
const NOT_NAMES = new Set(['Contact', 'Ask', 'Call', 'Email', 'Send', 'See', 'The', 'This', 'That', 'Please']);

function detect(text) {
    const found = [];
    PATTERNS.forEach(({ type, re }) => {
        for (const m of text.matchAll(re)) {
            if (type === 'PERSON' && NOT_NAMES.has(m[0].split(' ')[0])) continue;
            const start = m.index;
            const end = start + m[0].length;
            if (!found.some((f) => start < f.end && end > f.start)) found.push({ type, value: m[0], start, end });
        }
    });
    return found.sort((a, b) => a.start - b.start);
}

function fallbackHex(msg) {
    let h = 2166136261; let out = '';
    for (let r = 0; r < 8; r += 1) {
        for (let i = 0; i < msg.length; i += 1) { h ^= msg.charCodeAt(i) + r; h = Math.imul(h, 16777619); }
        out += (h >>> 0).toString(16).padStart(8, '0');
    }
    return out;
}

async function hmacHex(key, msg) {
    if (!window.crypto?.subtle) return fallbackHex(key + msg);
    const enc = new TextEncoder();
    const k = await window.crypto.subtle.importKey('raw', enc.encode(key), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
    const sig = await window.crypto.subtle.sign('HMAC', k, enc.encode(msg));
    return [...new Uint8Array(sig)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

const VIEWS = [
    { id: 'original', label: 'Original' },
    { id: 'sent', label: 'Sent to model' },
    { id: 'restored', label: 'Restored locally' },
];

export default function TokenizationDemo() {
    const [text, setText] = useState(SAMPLE);
    const [view, setView] = useState('sent');
    const [tokens, setTokens] = useState({});
    const demoKey = useMemo(() => `demo-${Math.random().toString(36).slice(2)}`, []);
    const entities = useMemo(() => detect(text), [text]);

    useEffect(() => {
        let cancelled = false;
        (async () => {
            const map = {};
            for (const e of entities) {
                const norm = `${e.type}:${e.value.trim().toLowerCase()}`;
                const d = await hmacHex(demoKey, norm);
                map[`${e.start}`] = `\u27e6${d.slice(0, 2).toUpperCase()}_${e.type}_${d.slice(2, 10).toUpperCase()}\u27e7`;
            }
            if (!cancelled) setTokens(map);
        })();
        return () => { cancelled = true; };
    }, [entities, demoKey]);

    const parts = [];
    let cursor = 0;
    entities.forEach((e) => {
        if (e.start > cursor) parts.push({ plain: text.slice(cursor, e.start) });
        parts.push({ ...e, token: tokens[`${e.start}`] || '⟦…⟧' });
        cursor = e.end;
    });
    if (cursor < text.length) parts.push({ plain: text.slice(cursor) });

    const vault = [];
    const seen = new Set();
    parts.forEach((p) => { if (p.type && !seen.has(p.token)) { seen.add(p.token); vault.push(p); } });

    return (
        <div className="demo-card">
            <div className="demo-grid">
                <div className="demo-input">
                    <label htmlFor="demo-text" className="demo-label">TRY YOUR OWN TEXT</label>
                    <textarea id="demo-text" value={text} onChange={(e) => setText(e.target.value)} rows={6} spellCheck="false" />
                    <div className="demo-actions">
                        <button type="button" onClick={() => setText(SAMPLE)}>Reset sample</button>
                        <span>{entities.length} sensitive value{entities.length === 1 ? '' : 's'} detected</span>
                    </div>
                </div>

                <div className="demo-output">
                    <div className="demo-tabs" role="tablist" aria-label="Transformation view">
                        {VIEWS.map((v) => (
                            <button key={v.id} type="button" role="tab" aria-selected={view === v.id} className={view === v.id ? 'active' : ''} onClick={() => setView(v.id)}>
                                {v.label}
                            </button>
                        ))}
                    </div>
                    <p className="demo-text" key={view} aria-live="polite">
                        {parts.map((p, i) => {
                            if (p.plain !== undefined) return <span key={i}>{p.plain}</span>;
                            if (view === 'sent') return <mark key={i} className="tok">{p.token}</mark>;
                            if (view === 'original') return <mark key={i} className="pii" data-type={p.type}>{p.value}</mark>;
                            return <mark key={i} className="restored">{p.value}</mark>;
                        })}
                    </p>
                    <div className="demo-vault">
                        <div className="demo-vault-head"><LockIcon size={13} /> Vault mapping (token → original)</div>
                        {vault.length === 0 && <div className="demo-empty">No sensitive values detected.</div>}
                        {vault.map((v) => (
                            <div className="demo-vault-row" key={v.token}>
                                <code>{v.token}</code><span>{v.type}</span><i>{view === 'sent' ? '•••••••' : v.value}</i>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            <p className="demo-note">
                Browser-only demo: tokens are derived with HMAC-SHA256 using a throwaway key and nothing leaves this page.
                In PrivaGraph, originals are stored in the AES-256-GCM encrypted vault and detection is configurable.
            </p>
        </div>
    );
}