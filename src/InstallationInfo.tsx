import { ArrowUpRight, Command, Monitor, Terminal, Timer, SlidersHorizontal, Activity, ChevronDown } from 'lucide-react';
import '@/installation-info.css';

const platforms = [
  { name: 'macOS', icon: Command, detail: 'Check the published installer for supported macOS versions and Apple Silicon or Intel compatibility.', note: 'Not signed or notarized. A security warning may appear. Advanced Mode is needed for extended Full Lock behaviour.' },
  { name: 'Windows', icon: Monitor, detail: 'Check release notes for the minimum Windows version and supported processor architecture.', note: 'Mode mapping has been corrected, but runtime behaviour has not yet been verified on physical systems.' },
  { name: 'Linux', icon: Terminal, detail: 'Check releases for package availability, supported distributions, and desktop environment requirements.', note: 'Linux packages and runtime compatibility have not been independently verified.' },
];
const updates = [
  { title: 'More predictable timed sessions', text: 'Clearer session cleanup and expiry handling help timed sessions end when intended.', icon: Timer },
  { title: 'Preferences handled with care', text: 'Consistent validation and improved upgrade handling help preserve existing preferences. Diagnostic log level now has an effect.', icon: SlidersHorizontal },
  { title: 'More useful live status', text: 'Elapsed time updates locally, and desktop tray information refreshes when the menu opens.', icon: Activity },
];

export default function InstallationInfo() {
  return <>
    <section className="requirements-section container" id="requirements">
      <div className="section-heading"><div><div className="eyebrow">BEFORE YOUR FIRST SESSION</div><h2>System requirements.</h2></div><p>Choose the right release for your computer.</p></div>
      <div className="requirements-grid">{platforms.map(platform => <article className="requirements-card" key={platform.name}><div className="requirements-title"><platform.icon size={22}/><h3>{platform.name}</h3></div><p>{platform.detail}</p><div className="requirements-caveat">{platform.note}</div></article>)}</div>
      <div className="requirements-disclaimer"><strong>Exact minimum requirements are not confirmed.</strong><p>Supported OS versions, RAM, disk space, and available installer architectures must be checked against the current published release. We won’t invent hardware specifications.</p><a href="https://github.com/abyssbugg/vigilpc/releases" target="_blank" rel="noreferrer">Check official release requirements <ArrowUpRight size={14}/></a></div>
    </section>
    <section className="release-section container" id="release-notes">
      <div className="section-heading"><div><div className="eyebrow">THOUGHTFUL IMPROVEMENTS</div><h2>A look at what’s improved.</h2></div><span className="release-date">29 NOV 2026 · REPORT PREVIEW</span></div>
      <div className="release-preview"><div className="release-intro"><span className="release-tag">Engineering modernization</span><h3>Better everyday control.<br/>Stronger foundations.</h3><p>Highlights from the supplied November 29 engineering report—not confirmation of a published release or the latest version.</p><a href="https://github.com/abyssbugg/vigilpc/releases" target="_blank" rel="noreferrer">View published release notes <ArrowUpRight size={14}/></a></div><div className="release-highlights">{updates.map(update => <article key={update.title}><update.icon size={20}/><div><h3>{update.title}</h3><p>{update.text}</p></div></article>)}</div></div>
      <details className="release-limitations"><summary>What this preview does not claim <ChevronDown size={16}/></summary><p>The report records 20 suites and 164 tests passing, but full integration tests were not executed. Windows and Linux runtime behaviour, real-release updates, and release workflow dry runs remain unverified. Signing, notarization, and published checksums are not configured or confirmed.</p></details>
    </section>
  </>;
}
