import { useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { Coffee, Download, Moon, Sun } from 'lucide-react';
import '@/awake-story.css';

const chapters = [
  { time: '11:42 PM', title: 'Your computer is working.', text: 'A large download, a long render, a presentation. It needs a few more minutes, and you need it to stay put.' },
  { time: '11:47 PM', title: 'Then it decides you’ve left.', text: 'Idle timers can’t tell that your work isn’t finished. The display goes dark and, depending on your settings, the system may sleep.' },
  { time: '11:47 PM', title: 'Unless VigilPC is keeping watch.', text: 'Choose a mode and your computer stays awake until you stop it, or until your timed session ends.' },
];
const ease = [0.22, 1, 0.36, 1] as const;

export default function AwakeStory() {
  const section = useRef<HTMLElement>(null);
  const reduced = Boolean(useReducedMotion());
  const [chapter, setChapter] = useState(0);
  const { scrollYProgress: p } = useScroll({ target: section, offset: ['start start', 'end end'] });
  useMotionValueEvent(p, 'change', value => setChapter(value < 0.36 ? 0 : value < 0.62 ? 1 : 2));

  const rotateY = useTransform(p, [0, 1], [-22, 14]);
  const rotateX = useTransform(p, [0, 0.5, 1], [10, 4, 0]);
  const scale = useTransform(p, [0, 0.62, 0.76, 1], [0.86, 0.94, 1.04, 1]);
  const dim = useTransform(p, [0, 0.3, 0.55, 0.62, 0.68], [0, 0, 0.92, 0.92, 0]);
  const room = useTransform(p, [0, 0.3, 0.55, 0.62, 0.7], [0.75, 0.75, 0.1, 0.1, 1]);
  const bloom = useTransform(p, [0.6, 0.7, 1], [0, 1, 0.4]);
  const ringScale = useTransform(p, [0.62, 0.82], [0.2, 9]);
  const ringOpacity = useTransform(p, [0.62, 0.66, 0.82], [0, 0.8, 0]);
  const progress = useTransform(p, [0, 0.3, 0.62, 0.95], [38, 47, 47, 100]);
  const width = useTransform(progress, value => `${value}%`);
  const percent = useTransform(progress, value => `${Math.round(value)}%`);
  const countdown = useTransform(p, [0.05, 0.42], [30, 0], { clamp: true });
  const countdownText = useTransform(countdown, value => `0:${String(Math.ceil(value)).padStart(2, '0')}`);

  const shown = reduced ? 2 : chapter;
  const idle = shown === 0
    ? <><Sun size={14}/> Display sleeps in {reduced ? '0:30' : <motion.span>{countdownText}</motion.span>}</>
    : shown === 1 ? <><Moon size={14}/> Display asleep</> : <><Coffee size={14}/> Staying awake · Display + Idle</>;

  return <section ref={section} className={`awake-story ${reduced ? 'is-static' : ''}`} aria-labelledby="awake-story-title">
    <div className="awake-sticky">
      <motion.div className="awake-room" style={reduced ? undefined : { opacity: room }} aria-hidden="true" />
      <motion.div className="awake-bloom" style={reduced ? { opacity: 0.4 } : { opacity: bloom }} aria-hidden="true" />
      <div className="awake-layout container">
        <div className="awake-copy">
          <h2 id="awake-story-title" className="awake-kicker">What sleep interrupts</h2>
          {reduced
            ? <ol className="awake-static-list">{chapters.map((item, index) => <li key={item.title}><span className="awake-time">0{index + 1} · {item.time}</span><h3>{item.title}</h3><p>{item.text}</p></li>)}</ol>
            : <>
              <ol className="sr-only">{chapters.map(item => <li key={item.title}>{item.title} {item.text}</li>)}</ol>
              <div className="awake-captions" aria-hidden="true">
                <AnimatePresence mode="wait">
                  <motion.div key={chapter} initial={{ opacity: 0, y: 28, filter: 'blur(8px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} exit={{ opacity: 0, y: -18, filter: 'blur(8px)' }} transition={{ duration: 0.55, ease }}>
                    <span className="awake-time">0{chapter + 1} · {chapters[chapter].time}</span>
                    <p className="awake-title">{chapters[chapter].title}</p>
                    <p className="awake-text">{chapters[chapter].text}</p>
                  </motion.div>
                </AnimatePresence>
              </div>
              <div className="awake-rail" aria-hidden="true"><motion.span style={{ scaleX: p }} />{chapters.map((item, index) => <i key={item.title} className={index <= chapter ? 'on' : ''} style={{ left: `${index * 50}%` }} />)}</div>
            </>}
          <p className="awake-footnote">Illustration only. Real behaviour depends on your chosen mode, platform, and system settings.</p>
        </div>
        <div className="awake-stage" aria-hidden="true">
          <motion.div className="monitor" style={reduced ? undefined : { rotateX, rotateY, scale }}>
            <div className="monitor-back" />
            <div className="monitor-screen">
              <div className="screen-bar"><span>Desktop</span><span className={`screen-tray ${shown === 2 ? 'awake' : ''}`}><Coffee size={12}/></span></div>
              <div className="screen-window">
                <div className="screen-window-head"><Download size={14}/> project-assets.zip</div>
                <div className="screen-progress"><motion.span style={{ width: reduced ? '100%' : width }} /></div>
                <div className="screen-meta"><span>{shown === 1 ? 'Waiting' : 'Downloading'}</span>{reduced ? <span>100%</span> : <motion.span>{percent}</motion.span>}</div>
              </div>
              <div className={`screen-idle ${shown === 2 ? 'awake' : ''}`}>{idle}</div>
              {!reduced && <motion.i className="wake-ring" style={{ scale: ringScale, opacity: ringOpacity }} />}
              {!reduced && <motion.div className="screen-dim" style={{ opacity: dim }}><Moon size={28}/></motion.div>}
            </div>
            <div className="monitor-neck" />
            <div className="monitor-base" />
          </motion.div>
          <motion.div className="monitor-floor" style={reduced ? undefined : { opacity: room }} />
        </div>
      </div>
    </div>
  </section>;
}
