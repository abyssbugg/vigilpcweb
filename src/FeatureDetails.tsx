import { useId, useState } from 'react';
import { ChevronDown } from 'lucide-react';

const descriptions = {
  modes: [
    ['Display + Idle', 'Keep the display and system awake.'],
    ['System Only', 'Let the display rest while your system stays awake.'],
    ['Full Lock', 'Extended controls where supported. On macOS, Advanced Mode is required for behaviour beyond Display + Idle.'],
    ['Timed Mode', 'End sleep prevention after your chosen duration.'],
  ],
  timer: [
    ['Choose a duration', 'Start a timed session for the task at hand.'],
    ['Watch your session', 'Check live elapsed time while the session is active.'],
    ['Let it finish', 'Sleep prevention ends when the time expires. You can also stop it yourself.'],
  ],
  tray: [
    ['Check without switching windows', 'Open the tray or menu bar controls to see current session information.'],
    ['Stay informed', 'Session information refreshes when the desktop menu opens. Controls and behaviour depend on your platform.'],
  ],
};

export default function FeatureDetails({ kind }: { kind: keyof typeof descriptions }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return <div className={`feature-interaction ${open ? 'is-open' : ''}`}>
    <button className="feature-explore" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
      {open ? 'Less detail' : kind === 'modes' ? 'Explore the modes' : kind === 'timer' ? 'How timed sessions work' : 'Explore desktop controls'}
      <ChevronDown size={16} />
    </button>
    <div className="feature-detail-panel" id={id} aria-hidden={!open}><div>
      {descriptions[kind].map(([title, text]) => <div className="feature-detail" key={title}><strong>{title}</strong><p>{text}</p></div>)}
    </div></div>
  </div>;
}
