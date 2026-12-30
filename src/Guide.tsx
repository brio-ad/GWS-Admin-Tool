import { useEffect } from 'react';
import { Check } from 'lucide-react';
import { FeatureFAQ, SiteFooter, SiteHeader, features as homeCards, questions, ControlBand } from './App';
import { moduleGroups, walkthroughs } from './feature-modules';
import './feature-guide.css';

type Feature = typeof moduleGroups[number]['modules'][number];
const features = moduleGroups.flatMap<Feature>(group => group.modules);
const findFeature = (id: string) => features.find(item => item.id === id)!;
const highlights = [
  ['signatures', 'Email Signatures', 'Keep every team signature on brand'],
  ['vacation', 'Vacation Responder', 'Set up replies before leave starts'],
  ['shared-drives', 'Shared Drive', 'Keep drive access in step with team changes'],
  ['groups-and-spaces', 'Assignment Rules', 'Give new hires access from day one'],
] as const;
const cards = homeCards.slice(2);
const featureQuestions = [
  ...questions.slice(0, 3),
  ['How do I share contacts with my team?', 'Add a client or supplier to shared contacts so colleagues can find their contact details. Check for an existing entry first.', 'shared-contacts'],
  ['Where can I check the domains my organization uses?', 'The domain list identifies your primary domain and any secondary domains associated with your organization.', 'domains'],
  ['How do I review administrator access?', 'Check each administrator’s assigned role against their current responsibilities. Update the role or remove access when it is no longer needed.', 'users'],
  [...questions[5], 'history'],
];

function Checklist({ feature }: { feature: Feature }) {
  return <ul className="fg-checks">
    {walkthroughs[feature.id].benefits.map(title =>
      <li key={title}><Check size={19} aria-hidden="true" />{title}</li>)}
  </ul>;
}

const controls = [
  ['signatures', 'Email Signatures', 'Deploy branded signatures org-wide in seconds—no expensive enterprise plan required.'],
  ['delegates', 'Email Delegates', 'Grant or revoke inbox access in a few clicks without digging through buried admin menus.'],
  ['email-recall', 'Email Recall', 'Pull back misdirected emails fast, with guided agent assistance whenever you need it.'],
  ['forwarding', 'Email Forwarding', 'Route and manage team emails effortlessly—zero clunky navigation or complex setup.'],
  ['vacation', 'Vacation Responder', 'Set or update out-of-office replies for any user instantly, even after they’ve logged off.'],
  ['directory', 'Directory', 'Keep user profiles and org data clean, synced, and simple to manage from one view.'],
] as const;

function Overview() {
  return <>
    <section className="fg-hero" aria-labelledby="features-title">
      <div className="comp-intro">
        <h1 id="features-title">Explore a Simpler Way to Manage Workspace</h1>
        <p>Make everyday tasks easier, reduce manual effort and save more time for what matters.</p>
      </div>
      <div className="fg-cards" id="modules">
        {cards.map(([title, copy, file]) => {
          const feature = findFeature(file.replace('.jpg', ''));
          return <article key={feature.id} className="comp-card" id={feature.id} aria-labelledby={'name-' + feature.id}>
            <div className="comp-art"><img src={'/product/' + feature.image} alt="" width="772" height="780" /></div>
            <div className="comp-card-copy"><h2 id={'name-' + feature.id}>{title}</h2><p>{copy}</p></div>
          </article>;
        })}
      </div>
    </section>
    <ControlBand>
      <div className="fg-controls">
        {controls.map(([slug, title, description], index) =>
          <article key={slug} id={slug === 'directory' ? slug : undefined} aria-labelledby={'control-' + slug}>
            <span aria-hidden="true">0{index + 1}</span>
            <h3 id={'control-' + slug}>{title}</h3>
            <p>{description}</p>
          </article>)}
      </div>
    </ControlBand>
    <section className="fg-highlights">
      <div className="comp-intro">
        <h2>Email settings and team access</h2>
        <p>Manage signatures, schedule replies, and assign access as teams change.</p>
      </div>
      {highlights.map(([id, label, title]) => {
        const feature = findFeature(id);
        return <article className="fg-row" key={id} id={id} aria-labelledby={'name-' + id}>
          <div className="fg-visual"><img src={'/product/' + feature.image} alt="" loading="lazy" /></div>
          <div className="fg-copy">
            <span id={'name-' + id}>{label}</span>
            <h3>{title}</h3>
            <p>{feature.copy}</p>
            <Checklist feature={feature} />
          </div>
        </article>;
      })}
    </section>
    <FeatureFAQ items={featureQuestions} title="Find the answers that you need" />
  </>;
}

export function Guide() {
  useEffect(() => {
    document.title = 'Features | Brio';
    // Keep bookmarked module URLs working after consolidation.
    const slug = location.pathname.split('/')[2];
    if (location.pathname !== '/features') {
      const hash = features.some(item => item.id === slug) ? '#' + slug : location.hash;
      history.replaceState(null, '', '/features' + location.search + hash);
    }
    const aliases: Record<string, string> = {
      'feature-index': 'modules', tools: 'modules', gmail: 'modules',
      people: 'shared-drives', oversight: 'domains',
    };
    function revealModule() {
      const hash = location.hash.slice(1);
      const target = document.getElementById(aliases[hash] ?? hash);
      if (target instanceof HTMLDetailsElement) target.open = true;
      target?.scrollIntoView({ behavior: 'instant' });
    }
    revealModule();
    window.addEventListener('hashchange', revealModule);
    return () => window.removeEventListener('hashchange', revealModule);
  }, []);

  return <div className="home-comp feature-guide">
    <SiteHeader guide active="features" />
    <main id="main" tabIndex={-1}><Overview /></main>
    <SiteFooter />
  </div>;
}
