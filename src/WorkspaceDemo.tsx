import { useState } from 'react';
import { ArrowDown, ArrowRight, Check, FolderClosed, Globe2, MessageSquare, Play, UserPlus, Users } from 'lucide-react';
import './workspace-demo.css';

const teams = {
  Engineering: { group: 'Engineering team', space: 'Engineering hub', drive: 'Engineering projects' },
  Operations: { group: 'Operations team', space: 'Operations hub', drive: 'Operations playbooks' },
  Sales: { group: 'Sales team', space: 'Sales hub', drive: 'Sales resources' },
};
type Team = keyof typeof teams;

export function OnboardingDemo() {
  const [team, setTeam] = useState<Team>('Engineering');
  const [run, setRun] = useState(0);
  const rule = teams[team];
  const destinations = [
    { name: 'Google Group', value: rule.group, Icon: Users },
    { name: 'Chat space', value: rule.space, Icon: MessageSquare },
    { name: 'Shared drive', value: rule.drive, Icon: FolderClosed },
  ];

  return (
    <section className="workspace-demo" id="onboarding" aria-labelledby="onboarding-title">
      <div className="workspace-demo-bar">
        <span><span className="workspace-demo-dot" /> Brio Workspace</span>
        <span>Interactive demo</span>
      </div>
      <div className="workspace-demo-body">
        <div className="workspace-demo-intro">
          <h2 id="onboarding-title">Build a day-one access workflow</h2>
          <p>Pick a department and run an example to see what a new employee would be added to.</p>
        </div>
        <div className="workspace-demo-controls">
          <label>Department <select value={team} onChange={event => { setTeam(event.target.value as Team); setRun(0); }}>
            {Object.keys(teams).map(name => <option key={name}>{name}</option>)}
          </select></label>
          <button type="button" onClick={() => setRun(previous => previous + 1)}><Play size={16} aria-hidden="true" /> {run ? 'Replay workflow' : 'Run workflow'}</button>
        </div>
        <div className={`workspace-flow${run ? ' is-running' : ''}`} key={run}>
          <div className="workspace-node"><UserPlus size={20} aria-hidden="true" /><div><small>Trigger</small><strong>Employee added</strong></div></div>
          <ArrowDown className="workspace-flow-arrow" size={20} aria-hidden="true" />
          <div className="workspace-node workspace-rule"><div><small>Condition</small><strong>Department is {team}</strong></div></div>
          <ArrowDown className="workspace-flow-arrow" size={20} aria-hidden="true" />
          <div className="workspace-destinations">
            {destinations.map(({ name, value, Icon }) => (
              <div className="workspace-node workspace-destination" key={name}>
                <Icon size={20} aria-hidden="true" />
                <div><small>{name}</small><strong>{value}</strong></div>
                {run > 0 && <Check className="workspace-check" size={16} aria-hidden="true" />}
              </div>
            ))}
          </div>
        </div>
        <p className="workspace-status" role="status">{run ? `Simulated assignments for ${team}: ${rule.group}, ${rule.space}, and ${rule.drive}.` : 'Preview uses sample data.'}</p>
      </div>
    </section>
  );
}

export function SharedDriveSection() {
  const [scope, setScope] = useState<'organization' | 'team'>('organization');
  const organization = scope === 'organization';
  const audiences = organization ? ['Engineering', 'Operations', 'Sales'] : ['Operations managers', 'Operations members'];

  return (
    <section className="workspace-sharing" id="shared-drives" aria-labelledby="shared-drives-title">
      <div className="workspace-sharing-copy">
        <h2 id="shared-drives-title">Share files across the organization</h2>
        <p>Put policies, templates, and onboarding resources in a shared drive. Use team drives for files meant for a specific department.</p>
        <div className="workspace-switch" role="group" aria-label="Preview sharing audience">
          <button type="button" aria-pressed={organization} onClick={() => setScope('organization')}>Organization-wide</button>
          <button type="button" aria-pressed={!organization} onClick={() => setScope('team')}>Team only</button>
        </div>
        <a className="workspace-demo-link" href="#onboarding">Try the onboarding workflow <ArrowRight size={18} aria-hidden="true" /></a>
      </div>
      <div className="workspace-share-preview" aria-live="polite">
        <div className="workspace-share-diagram" key={scope}>
          <div className="workspace-node"><FolderClosed size={24} aria-hidden="true" /><div><small>Shared drive</small><strong>{organization ? 'Company resources' : 'Operations playbooks'}</strong></div></div>
          <div className="workspace-sharing-line" aria-hidden="true" />
          <div className="workspace-share-audience">
            <small>{organization ? 'Organization-wide audience' : 'Operations audience'}</small>
            {audiences.map(name => <div className="workspace-node" key={name}>{organization ? <Globe2 size={18} aria-hidden="true" /> : <Users size={18} aria-hidden="true" />}<strong>{name}</strong><Check size={16} aria-hidden="true" /></div>)}
          </div>
        </div>
      </div>
    </section>
  );
}
