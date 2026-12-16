import { useEffect, useState } from 'react';
import { ArrowDownToLine, ArrowRight, ArrowUpRight, Check, Coffee, Command, Github, Menu, Minus, Monitor, Moon, Plus, ShieldCheck, SlidersHorizontal, Terminal, Timer, X } from 'lucide-react';
import ProductPreview from '@/ProductPreview';
import LiquidGlassButton from '@/LiquidGlassButton';
import usePageMotion from '@/usePageMotion';
import FeatureDetails from '@/FeatureDetails';
import DownloadSelector from '@/DownloadSelector';
import ProductSections from '@/ProductSections';
import InstallationInfo from '@/InstallationInfo';
import AwakeStory from '@/AwakeStory';
import '@/product-extras.css';
import '@/motion.css';
import '@/art-direction.css';

const releases = 'https://github.com/abyssbugg/vigilpc/releases';
const faqs = [
  ['What does VigilPC prevent?', 'VigilPC helps prevent your computer from sleeping during a session. Depending on your mode and platform, it can also keep your display awake. It is not a screen lock or a security tool.'],
  ['What’s the difference between the four modes?', 'Display + Idle keeps the screen and system awake. System Only allows the display to rest while preventing system sleep. Full Lock offers extended sleep-prevention controls where supported. Timed Mode ends a session after a chosen duration.'],
  ['Does Full Lock work the same on every platform?', 'No. On macOS, Full Lock without Advanced Mode behaves like Display + Idle. Advanced Mode uses macOS caffeinate for extended controls. Windows mode mapping has been corrected, but Windows and Linux runtime behaviour has not yet been verified on physical systems.'],
  ['Can I schedule a timed session?', 'Yes. Timed Mode lets you choose a duration and stops sleep prevention when the session expires. The preview above lets you try the interaction without changing your computer’s sleep settings.'],
  ['Does the CLI control the desktop app?', 'No. The command-line interface can start, inspect, and stop its own standalone sessions. It does not control or synchronize with a running desktop session.'],
  ['What are the system requirements?', 'Minimum OS versions, RAM, disk space, and available installer architectures have not been independently verified. Check the system requirements section and current published release before installing. Windows and Linux runtime compatibility is still unverified.'],
  ['Where can I read release notes?', 'The release notes preview summarizes the supplied November 29, 2026 modernization report. It is not confirmation of a published release or the current version. Use the official GitHub release page for published notes and available downloads.'],
  ['Where can I download VigilPC?', 'Use the project’s official GitHub release page linked below to check available releases. We could not independently verify the published installers. macOS signing and notarization are not yet configured, so you may encounter an operating-system security warning.'],
  ['Is VigilPC open source, and how do I report a problem?', 'The supplied project points to GitHub for releases. Check the repository’s current licence before using or redistributing the source, and use its issue tracker if available to report a problem. The current licence and repository availability could not be independently verified.'],
];

function App() {
  const [downloadOpen, setDownloadOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const motionRef = usePageMotion();
  return <div ref={motionRef}>
    <header className={scrolled ? 'site-header scrolled' : 'site-header'}><a href="#" className="brand"><span className="brand-mark"><Coffee size={21}/></span>vigil<span>pc</span></a><nav className={menuOpen ? 'navigation open' : 'navigation'}><a href="#features" onClick={() => setMenuOpen(false)}>Features</a><a href="#how-it-works" onClick={() => setMenuOpen(false)}>How it works</a><a href="#faq" onClick={() => setMenuOpen(false)}>FAQ</a><a href={releases} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={13}/></a></nav><LiquidGlassButton compact href="#download" onClick={event => { event.preventDefault(); setDownloadOpen(true); }}>Get VigilPC <ArrowDownToLine size={15}/></LiquidGlassButton><button className="mobile-toggle" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button></header>
    <main>
      <section className="hero container"><div className="hero-copy"><div className="eyebrow"><span className="status-dot"/> Small app. Uninterrupted possibilities.</div><h1>Keep your<br/>computer awake.<br/><span>Stay in control.</span></h1><p className="hero-description">Long downloads. Deep work. One more episode.<br className="desktop-break"/> Keep sleep from getting in the way, with simple<br className="desktop-break"/> controls that work on your terms.</p><div className="hero-actions"><LiquidGlassButton href="#download" onClick={event => { event.preventDefault(); setDownloadOpen(true); }}><ArrowDownToLine size={18}/> Get VigilPC <ArrowUpRight size={16}/></LiquidGlassButton><a className="text-link" href="#how-it-works">See how it works <ArrowRight size={16}/></a></div><div className="platform-line"><span><Command size={14}/> macOS</span><span><Monitor size={14}/> Windows</span><span><Terminal size={14}/> Linux</span><i/> <a href="#platforms">Platform details <ArrowUpRight size={12}/></a></div></div><ProductPreview/></section>
      <div className="use-case-strip container"><div>Deep work</div><i/><div>Big downloads</div><i/><div>Presentations</div><i/><div>Long-running tasks</div><i/><div>Just one more episode</div></div>
      <AwakeStory />
      <section className="features-section container" id="features"><div className="section-heading"><div><div className="eyebrow">Less interruption. More intention.</div><h2>Quietly capable. Completely in your control.</h2></div><p>Everything you need to stay awake. Nothing that gets in your way.</p></div><div className="feature-grid"><article className="feature-card wide"><div className="feature-icon"><SlidersHorizontal size={21}/></div><h3>The right mode for the moment.</h3><p>Keep your display on, let it rest while your system works, or set a timed session. Choose what stays awake.</p><div className="mode-chips"><span><Monitor size={14}/> Display + Idle</span><span><Moon size={14}/> System Only</span><span><ShieldCheck size={14}/> Full Lock</span><span><Timer size={14}/> Timed Mode</span></div><FeatureDetails kind="modes" /></article><article className="feature-card"><div className="feature-icon"><Timer size={21}/></div><h3>Your time. Your terms.</h3><p>Set a duration and get back to what matters. Sleep prevention stops when your timed session ends.</p><div className="timer-visual" aria-hidden="true"><span>00<b>:</b>45<b>:</b>00</span><small>Set it. Get on with it.</small></div><FeatureDetails kind="timer" /></article><article className="feature-card"><div className="feature-icon"><Command size={21}/></div><h3>Right there. Out of the way.</h3><p>Convenient tray and menu bar controls. Current session status, without another window in your way.</p><div className="mini-tray"><Coffee size={16}/><span>Sleep prevention active</span><span className="status-dot"/></div><FeatureDetails kind="tray" /></article></div></section>
      <section className="how-section container" id="how-it-works"><div className="section-heading"><div><h2>Three steps. Then forget about it.</h2></div></div><div className="steps">{[{title:'Open VigilPC',text:'A small desktop app with a simple purpose: keep sleep from interrupting you.'},{title:'Choose your mode',text:'Decide what stays awake and, if you like, for how long.'},{title:'Get back to your flow',text:'See live elapsed time, check the tray, or stop your session whenever you want.'}].map((step,index)=><article key={step.title}><span className="step-number">0{index+1}</span><h3>{step.title}</h3><p>{step.text}</p></article>)}</div></section>
      <section className="engineering-section container" id="platforms"><div><div className="eyebrow">Thoughtful under the surface</div><h2>Small footprint.<br/>Careful foundations.</h2><p>Clear modes. More predictable timed sessions. Better preservation of preferences. The details matter, even when you don’t see them.</p><div className="engineering-points"><span><Check size={15}/> Live session information</span><span><Check size={15}/> Configurable diagnostic detail</span><span><Check size={15}/> More careful diagnostic redaction</span></div></div><div className="quality-card"><span className="quality-label"><ShieldCheck size={17}/> Engineering snapshot</span><div className="quality-stats"><div><strong>164</strong><span>passing tests</span></div><div><strong>20</strong><span>test suites</span></div></div><p>Reported in the November 29, 2026 modernization review. A stronger quality process, not a claim of universal production readiness.</p><div className="platform-note"><strong>A note on platforms</strong><p>macOS Full Lock requires Advanced Mode for extended behaviour. Windows and Linux runtime testing, full integration testing, and real-release updates remain unverified.</p></div></div></section>
      <ProductSections />
      <InstallationInfo />
      <section className="faq-section container" id="faq"><div className="faq-intro"><h2>Good questions. Straight answers.</h2><p>No grand promises. Just a little clarity.</p></div><div className="faq-list">{faqs.map(([question,answer],index)=><article className={openFaq===index?'faq-item expanded':'faq-item'} key={question}><button id={`faq-question-${index}`} aria-expanded={openFaq===index} aria-controls={`faq-${index}`} onKeyDown={event => {
        if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) return;
        event.preventDefault();
        const next = event.key === 'Home' ? 0 : event.key === 'End' ? faqs.length - 1 : (index + (event.key === 'ArrowDown' ? 1 : -1) + faqs.length) % faqs.length;
        document.getElementById(`faq-question-${next}`)?.focus();
      }} onClick={()=>setOpenFaq(openFaq===index?null:index)}><span className="faq-index" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span><span className="faq-question">{question}</span>{openFaq === index ? <Minus size={18}/> : <Plus size={18}/>}</button><div className="faq-answer" id={`faq-${index}`} role="region" aria-labelledby={`faq-question-${index}`} aria-hidden={openFaq!==index}><div><p>{answer}</p></div></div></article>)}</div></section>
      <section className="download-section container" id="download"><div className="download-glow"/><div className="eyebrow">Your computer. Your call.</div><h2>Stay awake.<br/><span>Stay in your flow.</span></h2><p>Get VigilPC from the official project release page.</p><LiquidGlassButton href="#download" onClick={event => { event.preventDefault(); setDownloadOpen(true); }}><Github size={18}/> Choose your download <ArrowUpRight size={16}/></LiquidGlassButton><p className="download-note">Release availability could not be verified. macOS downloads are not yet signed or notarized.</p></section>
    </main><footer className="site-footer container"><a href="#" className="brand"><span className="brand-mark"><Coffee size={18}/></span>vigil<span>pc</span></a><span>A little utility for uninterrupted possibilities.</span><a href={releases} target="_blank" rel="noreferrer">Project releases <ArrowUpRight size={13}/></a><span className="footer-year">© {new Date().getFullYear()} VigilPC</span></footer>
    <DownloadSelector open={downloadOpen} onClose={() => setDownloadOpen(false)} />
  </div>;
}
export default App;
