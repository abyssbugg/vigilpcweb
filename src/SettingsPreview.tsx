import { useState } from 'react';
import { Settings, Terminal } from 'lucide-react';

export default function SettingsPreview() {
  const [level, setLevel] = useState('info');
  return <div className="settings-preview">
    <div className="settings-preview-heading"><Settings size={22}/><div><strong>Preferences</strong><p>A little more control over the details.</p></div></div>
    <label className="settings-field"><span>Diagnostic log level<small>Choose how much diagnostic detail is recorded.</small></span><select value={level} onChange={event => setLevel(event.target.value)}><option value="error">Error</option><option value="warn">Warning</option><option value="info">Info</option><option value="debug">Debug</option></select></label>
    <div className="diagnostic-sample"><span><Terminal size={13}/> ILLUSTRATIVE DIAGNOSTICS</span><code>{level === 'error' ? 'Errors only · no sample errors' : level === 'warn' ? 'Warnings and errors · no sample warnings' : level === 'debug' ? 'DEBUG · Detailed session diagnostics\nINFO · Session started' : 'INFO · Session started'}</code></div>
    <div className="settings-explanation"><strong>Preferences that stay consistent.</strong><p>VigilPC validates preferences and improves their preservation during upgrades. Log level is an implemented application setting.</p></div>
    <p className="settings-demo-note">Demonstration only. Changes here are temporary and do not update the desktop app or your device.</p>
  </div>;
}
