import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { ArrowUpRight, Command, Monitor, Terminal, X } from 'lucide-react';

const platforms = [
  { name: 'macOS', icon: Command, note: 'Signing and notarization are not configured. macOS may show a security warning. Check the release page for architecture and installation instructions.' },
  { name: 'Windows', icon: Monitor, note: 'Windows runtime behaviour has not yet been verified on physical systems. Check published release assets for a compatible installer.' },
  { name: 'Linux', icon: Terminal, note: 'Linux runtime behaviour has not yet been verified on physical systems. A Linux package is not confirmed; check the release page for availability.' },
];

export default function DownloadSelector({ open, onClose }: { open: boolean; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [platform, setPlatform] = useState(0);
  useEffect(() => {
    if (!open) return;
    const element = dialog.current;
    element?.showModal();
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { element?.close(); document.body.style.overflow = previous; };
  }, [open]);
  return <dialog className="download-dialog" ref={dialog} onClose={onClose} onClick={event => { if (event.target === event.currentTarget) onClose(); }} aria-labelledby="download-title" aria-describedby="download-description">
    <div className="download-dialog-inner">
      <button className="dialog-close" aria-label="Close download selector" onClick={onClose}><X size={20} /></button>
      <h2 id="download-title">Choose your platform.</h2>
      <p id="download-description">Check official releases for a download that matches your computer.</p>
      <div className="platform-options" role="group" aria-label="Choose operating system" style={{ '--segment': platform } as CSSProperties}><span className="platform-indicator" aria-hidden="true" />{platforms.map((item, index) => <button key={item.name} aria-pressed={platform === index} className={platform === index ? 'selected' : ''} onClick={() => setPlatform(index)}><item.icon size={16}/>{item.name}</button>)}</div>
      <div className="download-platform-note" aria-live="polite"><strong>{platforms[platform].name} · before you download</strong><p>{platforms[platform].note}</p></div>
      <a className="dialog-release-link" href="https://github.com/abyssbugg/vigilpc/releases" target="_blank" rel="noreferrer">Check {platforms[platform].name} release availability <ArrowUpRight size={16}/></a>
      <p className="download-availability">Published installers could not be independently verified. This opens the official release page, not a direct installer.</p>
    </div>
  </dialog>;
}
