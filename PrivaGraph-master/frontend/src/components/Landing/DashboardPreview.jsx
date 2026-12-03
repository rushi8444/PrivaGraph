import { UploadCloudIcon, ChatIcon, NetworkIcon, AuditIcon, FileTextIcon, ShieldIcon, CheckCircleIcon } from '../Common/Icons';

export default function DashboardPreview() {
    return (
        <div className="dash reveal" role="img" aria-label="Illustrative preview of the PrivaGraph workspace with sample data">
            <div className="dash-bar">
                <div className="hv-dots"><i /><i /><i /></div>
                <span>app / query</span>
                <em>Illustrative preview · sample data</em>
            </div>
            <div className="dash-body">
                <aside className="dash-side">
                    <b><ShieldIcon size={14} /> PrivaGraph</b>
                    <span className="on"><ChatIcon size={13} /> New chat</span>
                    <span><NetworkIcon size={13} /> How it works</span>
                    <span><FileTextIcon size={13} /> Documents</span>
                    <small>RECENTS</small>
                    <span className="dim">Reporting lines</span>
                    <span className="dim">Q3 contracts</span>
                </aside>
                <div className="dash-main">
                    <section className="dash-panel">
                        <h4><UploadCloudIcon size={14} /> Documents</h4>
                        <div className="dash-drop">Drop OKF, PDF, CSV or XLSX files</div>
                        <div className="dash-file"><FileTextIcon size={13} /> staff-directory.csv <b>Tokenized</b></div>
                        <div className="dash-file"><FileTextIcon size={13} /> policy.pdf <b>Tokenized</b></div>
                    </section>
                    <section className="dash-panel">
                        <h4><ChatIcon size={14} /> Ask your data</h4>
                        <div className="dash-q">How are these records connected?</div>
                        <div className="dash-a"><CheckCircleIcon size={13} /> Evidence retrieved <small>Graph facts + matching passages · 2 SOURCES</small></div>
                    </section>
                    <section className="dash-panel">
                        <h4><NetworkIcon size={14} /> Knowledge graph</h4>
                        <svg viewBox="0 0 220 110" className="dash-graph" aria-hidden="true">
                            <g className="hv-lines"><path d="M40 60 L110 25 L180 55 M110 25 L120 90 M40 60 L120 90" /></g>
                            {[[40, 60], [110, 25], [180, 55], [120, 90]].map(([x, y], i) => (
                                <circle key={i} className="hv-node" cx={x} cy={y} r="6" style={{ animationDelay: `${i * 0.4}s` }} />
                            ))}
                        </svg>
                    </section>
                    <section className="dash-panel">
                        <h4><AuditIcon size={14} /> Audit history</h4>
                        <div className="dash-row"><i /> document ingested <b>chain ✓</b></div>
                        <div className="dash-row"><i /> query processed <b>chain ✓</b></div>
                        <div className="dash-row"><i /> answer restored <b>chain ✓</b></div>
                    </section>
                </div>
            </div>
        </div>
    );
}