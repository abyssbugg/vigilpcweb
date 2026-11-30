import { MessageSquare, ShieldCheck } from 'lucide-react';

const rows = [
  ['Display + Idle', 'Display and system', 'Until you stop it', 'Keeping content visible'],
  ['System Only', 'System; display may rest', 'Until you stop it', 'Long-running background tasks'],
  ['Full Lock', 'Extended controls where supported', 'Until you stop it', 'Platform-specific sleep prevention'],
  ['Timed Mode', 'Display and system', 'Your chosen duration', 'A session with a clear finish'],
];

export default function ProductSections() {
  return <>
    <section className="comparison-section container" id="comparison">
      <div className="section-heading"><div><div className="eyebrow">CHOOSE WITH CONFIDENCE</div><h2>Four modes. One clear comparison.</h2></div><p>The right setting for your next session.</p></div>
      <div className="comparison-scroll" tabIndex={0} role="region" aria-label="Sleep mode comparison, scroll horizontally on smaller screens"><table><caption>VigilPC sleep-prevention modes</caption><thead><tr><th scope="col">Mode</th><th scope="col">What stays awake</th><th scope="col">Session length</th><th scope="col">Useful for</th></tr></thead><tbody>{rows.map(row => <tr key={row[0]}>{row.map((cell,index) => index === 0 ? <th scope="row" key={cell}>{cell}</th> : <td key={cell}>{cell}</td>)}</tr>)}</tbody></table></div>
      <p className="comparison-note"><ShieldCheck size={16}/> On macOS, Full Lock without Advanced Mode equals Display + Idle. Windows and Linux runtime behaviour remains unverified.</p>
    </section>
    <section className="reviews-section container" id="reviews">
      <div><div className="eyebrow">REAL PEOPLE. REAL EXPERIENCES.</div><h2>Customer reviews.<br/><span>Honest by design.</span></h2><p>Trust comes from real experiences, not invented quotes.</p></div>
      <div className="reviews-empty"><span className="feature-icon"><MessageSquare size={24}/></span><h3>No verified reviews published yet.</h3><p>We haven’t received verified customer reviews to feature here. We won’t display fabricated ratings, names, or testimonials.</p><span className="review-status">Awaiting verified customer feedback</span></div>
    </section>
  </>;
}
