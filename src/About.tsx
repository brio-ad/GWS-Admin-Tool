import { useState } from 'react';
import { Actions, ControlBand, SiteFooter, SiteHeader } from './App';
import './feature-guide.css';
import './about.css';

const work = [
  { name: 'Cloud', title: 'Build on the cloud', copy: 'We plan and manage cloud environments that are secure, scalable, and ready for the way your people work.', bullets: ['Cloud migration planning', 'Security and governance', 'Reliable infrastructure'] },
  { name: 'AI', title: 'Put AI to work', copy: 'We help teams find practical, responsible ways to use AI across everyday work and internal operations.', bullets: ['AI readiness and strategy', 'Workflow automation', 'Responsible adoption'] },
  { name: 'Digital Workspace', title: 'Connect your workplace', copy: 'We help you choose Google Workspace or Microsoft 365, move your email and files, and set up team access.', bullets: ['Business email and calendars', 'File sharing and collaboration', 'Migration and user training'] },
  { name: 'Data', title: 'Make data useful', copy: 'We turn scattered information into useful systems with better governance, reporting, and decisions your team can trust.', bullets: ['Data strategy and governance', 'Reporting and dashboards', 'Connected business systems'] },
  { name: 'App Development', title: 'Create better tools', copy: 'We design and build focused applications that remove friction from complex processes and create room for better work.', bullets: ['Product discovery and design', 'Web application development', 'Integrations and support'] },
] as const;

// Replace these placeholders with approved portrait assets, names, roles, and LinkedIn URLs.
const people = [
  { initials: 'CB', name: 'Corey Blakeslee', role: 'Business Development Specialist', avatar: '/avatars/corey-enhanced.png', linkedIn: 'https://www.linkedin.com/in/corey-blakeslee-45a048273/' },
  { initials: 'MH', name: 'Mohammed Hasnain', role: 'Senior Associate Cloud Sales', avatar: '/avatars/mohammed-enhanced.png', linkedIn: 'https://www.linkedin.com/' },
  { initials: 'SM', name: 'Sion M Cruz', role: 'Google Workspace Engineer', avatar: '/avatars/sion-enhanced.png', linkedIn: 'https://www.linkedin.com/' },
];

const principles = [
  ['01', 'Listen first', 'We start with the people, processes, and goals behind the technology.'],
  ['02', 'Make it simpler', 'We remove unnecessary steps and make complex systems easier to own.'],
  ['03', 'Keep it useful', 'We build for real work today, with a clear path to what comes next.'],
] as const;

function WhatWeDo() {
  const [selected, setSelected] = useState(0);
  const item = work[selected];
  return <section className="about-what" id="what-we-do" aria-labelledby="what-we-do-title">
    <div className="about-what-intro"><h2 id="what-we-do-title">What we do at Brio</h2><p>Explore how our consultants and engineers can help your team.</p></div>
    <div className="about-work-tabs" role="tablist" aria-label="Brio services">
      {work.map((service, index) => (
        <button key={service.name} id={`work-tab-${index}`} role="tab"
          aria-selected={selected === index} aria-controls="work-panel"
          tabIndex={selected === index ? 0 : -1}
          className={selected === index ? 'is-active' : ''}
          onClick={() => setSelected(index)}
          onKeyDown={event => {
            const last = work.length - 1;
            const targets: Record<string, number> = {
              ArrowLeft: index === 0 ? last : index - 1,
              ArrowRight: index === last ? 0 : index + 1,
              Home: 0, End: last,
            };
            const next = targets[event.key];
            if (next === undefined) return;
            event.preventDefault();
            setSelected(next);
            document.getElementById(`work-tab-${next}`)?.focus();
          }}>{service.name}</button>
      ))}
    </div>
    <div className="about-work-panel" id="work-panel" role="tabpanel" aria-labelledby={`work-tab-${selected}`} aria-live="polite"><div><h3>{item.title}</h3><p>{item.copy}</p></div><ul>{item.bullets.map(bullet => <li key={bullet}>{bullet}</li>)}</ul></div>
  </section>;
}

export function About() {
  return <div className="site home-comp feature-guide about-page">
    <SiteHeader guide active="about" />
    <main id="main" tabIndex={-1}>
      <section className="fg-hero about-hero" aria-labelledby="about-title">
        <div className="comp-intro">
          <h1 id="about-title">About Brio</h1>
          <p>We help organizations make technology feel simpler, more useful, and more human.</p>
          <Actions start="#what-we-do" startLabel="Explore Services" />
        </div>
      </section>
      <ControlBand id="who-we-are" title="Technology that works for people." accent="Better work, made simpler."><div className="about-principles">{principles.map(([number, title, copy]) => <article key={number}><span>{number}</span><h3>{title}</h3><p>{copy}</p></article>)}</div></ControlBand>
      <WhatWeDo />
      <section className="about-people" aria-labelledby="people-title"><div className="comp-intro"><h2 id="people-title">People behind Brio</h2><p>Meet the people making Brio better.</p></div><div className="about-people-grid">{people.map(person => <article className="about-person" key={person.initials}><div className="about-avatar"><img src={person.avatar} alt={`Professional portrait of ${person.name}`} loading="lazy" /></div><div className="about-person-copy"><h3>{person.name}</h3><p>{person.role}</p><a href={person.linkedIn} target="_blank" rel="noreferrer" aria-label={`LinkedIn profile for ${person.name}`}>LinkedIn</a></div></article>)}</div></section>
    </main><SiteFooter />
  </div>;
}
