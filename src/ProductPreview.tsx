import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import SettingsPreview from '@/SettingsPreview';
import { Activity, ArrowUpRight, Check, ChevronDown, Coffee, Monitor, Moon, Power, Settings, Shield, Timer } from 'lucide-react';

const modes = [
  { name: 'Display + Idle', detail: 'Keep your screen and system awake', icon: Monitor },
  { name: 'System Only', detail: 'Let your screen rest. Keep working.', icon: Moon },
  { name: 'Full Lock', detail: 'Extended sleep-prevention controls', icon: Shield },
  { name: 'Timed Mode', detail: 'Stay awake on your schedule', icon: Timer },
];

export default function ProductPreview() {
  const [mode, setMode] = useState(0);
  const [tab, setTab] = useState<'session' | 'settings'>('session');
  const [active, setActive] = useState(true);
  const [elapsed, setElapsed] = useState(0);
  const [duration, setDuration] = useState('60');
  const [tour, setTour] = useState(false);
  const [floatingPaused, setFloatingPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [reduced, setReduced] = useState(false);
  const scene = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const still = Boolean(prefersReduced) || floatingPaused;
  const { scrollYProgress } = useScroll({ target: scene, offset: ['start start', 'end start'] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });
  const rotateX = useTransform(progress, [0, 0.6], [9, 0]);
  const rotateY = useTransform(progress, [0, 0.6], [-11, 0]);
  const scale = useTransform(progress, [0, 0.6], [0.97, 1.02]);
  const lift = useTransform(progress, [0, 1], [0, -48]);
  const sheen = useTransform(progress, [0, 0.7], ['-70%', '170%']);
  const camera = still ? undefined : { rotateX, rotateY, scale, y: lift };
  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => { setReduced(preference.matches); if (preference.matches) setTour(false); };
    update();
    preference.addEventListener('change', update);
    const observer = new IntersectionObserver(entries => setVisible(entries[0].isIntersecting));
    if (scene.current) observer.observe(scene.current);
    const onVisibility = () => { if (document.hidden) setTour(false); };
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      observer.disconnect();
      preference.removeEventListener('change', update);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);
  useEffect(() => {
    if (!tour || !visible || reduced) return;
    const interval = window.setInterval(() => {
      setMode(value => (value + 1) % modes.length);
      setElapsed(0);
    }, 4500);
    return () => window.clearInterval(interval);
  }, [tour, visible, reduced]);
  useEffect(() => {
    if (!active) return;
    const timeout = window.setTimeout(() => {
      const next = elapsed + 1;
      setElapsed(next);
      if (mode === 3 && next >= Number(duration) * 60) setActive(false);
    }, 1000);
    return () => window.clearTimeout(timeout);
  }, [active, mode, duration, elapsed]);
  return <div className={`preview-scene ${floatingPaused ? 'floating-paused' : ''}`} ref={scene}>
    <div className="preview-ground-shadow" aria-hidden="true" />
    <motion.div className="preview-stage" style={camera}>
    <motion.div className="preview-depth" initial={prefersReduced ? false : { opacity: 0, rotateX: 26, y: 64 }} animate={{ opacity: 1, rotateX: 0, y: 0 }} transition={{ duration: 1.3, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}>
    <div className="app-window">
      {!still && <motion.span className="window-sheen" style={{ x: sheen }} aria-hidden="true" />}
      <div className="window-title"><div className="traffic-lights"><i /><i /><i /></div><span>VigilPC</span><Settings size={14} /></div>
      <div className="app-content">
        <div className="app-heading"><div className="app-brand"><Coffee size={22} /><span>VigilPC</span></div><span className="app-version">DESKTOP PREVIEW</span></div>
        <div className="preview-tabs" role="tablist" aria-label="Desktop demonstration views" onKeyDown={event => {
          if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
          event.preventDefault();
          const next = event.key === 'Home' ? 'session' : event.key === 'End' ? 'settings' : tab === 'session' ? 'settings' : 'session';
          setTab(next);
          if (next === 'settings') setTour(false);
          event.currentTarget.querySelector<HTMLButtonElement>(`#${next}-tab`)?.focus();
        }}><button id="session-tab" tabIndex={tab === 'session' ? 0 : -1} role="tab" aria-selected={tab === 'session'} aria-controls="session-panel" onClick={() => setTab('session')}>Session</button><button id="settings-tab" tabIndex={tab === 'settings' ? 0 : -1} role="tab" aria-selected={tab === 'settings'} aria-controls="settings-panel" onClick={() => { setTour(false); setTab('settings'); }}>Settings</button></div>
        <div className="preview-panels">
        <div id="settings-panel" role="tabpanel" aria-labelledby="settings-tab" hidden={tab !== 'settings'}><SettingsPreview /></div>
        <div id="session-panel" role="tabpanel" aria-labelledby="session-tab" hidden={tab !== 'session'}>
        <div className={`session-status ${active ? '' : 'paused'}`} role="status" aria-live="polite"><div className="power-icon"><Power size={24} /></div><div><strong>{active ? 'Your computer is staying awake' : 'Sleep prevention is paused'}</strong><span>{active ? 'Stay focused. We’ve got the rest.' : 'Ready when you are.'}</span></div><span className="status-dot" /></div>
        <div className="app-section-label">SLEEP PREVENTION MODE</div>
        <div className="mode-list" style={{ '--mode': mode } as CSSProperties}><span className="mode-indicator" aria-hidden="true" />{modes.map((item, index) => <button key={item.name} aria-pressed={mode === index} className={`mode-option ${mode === index ? 'selected' : ''}`} onClick={() => { setTour(false); setMode(index); setElapsed(0); }}><item.icon size={20} /><span><strong>{item.name}</strong><small>{item.detail}</small></span><span className="radio">{mode === index && <Check size={12} />}</span></button>)}</div>
        <div className="preview-context"><div key={mode} className="mode-context">{mode === 2 ? 'macOS: extended Full Lock requires Advanced Mode.' : modes[mode].detail}</div></div>
        <label className={`duration-label ${mode === 3 ? '' : 'duration-hidden'}`} aria-hidden={mode !== 3}>Session duration<select disabled={mode !== 3} value={duration} onChange={event => { setTour(false); setDuration(event.target.value); setElapsed(0); }}><option value="15">15 minutes</option><option value="30">30 minutes</option><option value="60">1 hour</option></select><ChevronDown size={12}/></label>
        <div className="session-details"><div><span><Activity size={12} /> ELAPSED TIME</span><strong>{String(Math.floor(elapsed / 3600)).padStart(2, '0')}<b>:</b>{String(Math.floor(elapsed / 60) % 60).padStart(2, '0')}<b>:</b><span className="timer-second" key={elapsed}>{String(elapsed % 60).padStart(2, '0')}</span></strong></div><div><span>SESSION</span><strong className="session-mode" key={mode}>{mode === 3 ? `${duration} minutes` : 'Until you stop it'}</strong></div></div>
        <button className="stop-button" onClick={() => { setTour(false); if (!active) setElapsed(0); setActive(!active); }}><Power size={15} />{active ? 'Stop sleep prevention' : 'Start sleep prevention'}</button>
        <div className="preview-tour"><button disabled={reduced} aria-pressed={tour} onClick={() => setTour(!tour)}>{tour ? 'Pause mode tour' : 'Play mode tour'} <span aria-hidden="true">{tour ? 'Ⅱ' : '▷'}</span></button></div>
        <div className="tour-status"><span>{tour ? `Mode tour · ${mode + 1} of 4` : 'Choose a mode or play the guided tour'}</span><div className="tour-track" aria-hidden="true">{tour && <span key={mode} style={{ animationPlayState: visible && !reduced ? 'running' : 'paused' }} />}</div></div>
        </div>
        </div>
        <p className="preview-disclaimer">Interactive demonstration · does not change your device</p>
      </div>
      <div className="window-footer"><span><span className={active ? 'status-dot' : 'inactive-dot'} /> {active ? 'Sleep prevention active' : 'Ready to start'}</span><span>Made for your flow <ArrowUpRight size={11}/></span></div>
    </div>
    <div className="floating-badge"><div><Timer size={20}/></div><span>On your terms.<strong>Not your computer’s.</strong></span></div>
    </motion.div>
    </motion.div>
    <button className="preview-motion-toggle" disabled={reduced} aria-pressed={floatingPaused} onClick={() => setFloatingPaused(!floatingPaused)}>{reduced ? 'Motion reduced' : floatingPaused ? 'Resume preview motion' : 'Pause preview motion'}</button>
  </div>;
}
