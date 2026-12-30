import { useRef, useState } from 'react';
import { moduleGroups } from './feature-modules';
import { ArrowRight, Menu, Plus, Search, X } from 'lucide-react';
import '@fontsource-variable/montserrat';
import './styles.css';
import './home-comp.css';

export const features = [
  ['Design & maintain signature templates','Build reusable templates, preview before sending, assign to users, groups, or the directory, and deploy.','signatures.jpg'],
  ['Vacation Responder','Set scheduled out-of-office replies, customize messages, and assign delegates for urgent emails.','vacation.jpg'],
  ['Email Delegates','Grant inbox access to trusted teammates so they can read, send, and manage mail.','delegates.jpg'],
  ['Email Recall','Pull back sent messages within the allowed window before recipients read them.','email-recall.jpg'],
  ['Email Forwarding','Route incoming emails automatically to selected addresses or teams.','forwarding.jpg'],
];
export const headline = 'Zero console grunt work. Total Workspace clarity';
export const subhead = 'A simpler way to think about everyday Google Workspace administration.';
export const stats = [['60,000 +', 'Happy users.'], ['600 +', 'Businesses Served'], ['8+', 'Modules'], ['120+', 'Hours Saved']];
export const questions = [
  ['Can I preview a signature before rolling it out?', 'Yes. Preview the template with employee details and review recipients before deployment.'],
  ['Can I schedule an out-of-office reply for an employee?', 'Choose the employee, set the dates, and customize the reply before applying it.'],
  ['How does mailbox delegation work?', 'Delegate access to a trusted teammate so they can read, send, and manage mail on behalf of the mailbox owner.'],
  ['How do assignment rules help with onboarding?', 'Configure rules to add new employees to designated groups and chat spaces.'],
  ['Can I control who has access to a shared drive?', 'Once a drive is authorized, you can assign it to teams and manage individual access.'],
  ['Can I see what changed and when?', 'Activity history lets you review changes made through the panel and see when they happened.'],
  ['How can I discuss pricing and rollout?', 'Contact sales to discuss your current setup, the workflows you want to manage, and pricing.'],
];

export function Logo({ href = "#home" }: { href?: string }) {
  return <a className="comp-logo" href={href}><img src="/favicon.svg" alt="GWS Admin Tools home" width="44" height="44" /></a>;
}

export function Actions({ start, contact = "/contact-us", startLabel = "Get Started" }: { start?: string; contact?: string; startLabel?: string } = {}) {
  const label = <>{startLabel} <span className="comp-action-arrow"><ArrowRight size={12} aria-hidden="true" /></span></>;
  return <div className="actions comp-actions">
    {start ? <a className="yellow" href={start}>{label}</a> : <button className="yellow" type="button" disabled>{label}</button>}
    <a className="outline" href={contact}>Contact Us</a>
  </div>;
}

export const featureArt = ['signature', 'vacation', 'delegates', 'recall', 'forwarding'];

export function FeatureCard({ title, copy, art, wide, slug }: { title: string; copy: string; art: string; wide: boolean; slug: string }) {
  return <article className={`comp-card${wide ? ' comp-wide' : ''}`}>
    <div className="comp-art"><img src={`/product/${art}-art.png`} alt="" loading="lazy" width={wide ? 1192 : 772} height={wide ? 640 : 780} /></div>
    <div className="comp-card-copy"><h3><a href={`/features#${slug}`}>{title}</a></h3><p>{copy}</p></div>
  </article>;
}

const searchable = moduleGroups.flatMap<typeof moduleGroups[number]['modules'][number]>(group => group.modules);

export function SiteHeader({ guide = false, active }: { guide?: boolean; active?: 'features' | 'about' | 'contact' }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState('');
  const matches = searchable.filter(item => {
    const card = features.find(([, , file]) => file === item.id + '.jpg');
    return [item.name, item.copy, item.id, card?.[0]].join(' ').toLowerCase().includes(query.trim().toLowerCase());
  });
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const home = guide ? '/' : '';

  return <>
    <a className="site-skip" href="#main">Skip to content</a>
    <header className="topbar" onKeyDown={event => {
      if (event.key === 'Escape' && open) {
        setOpen(false);
        trigger.current?.focus();
      }
    }}>
      <Logo href={home || '#home'} />
      <button className="site-menu" ref={trigger} aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen(!open)}>
        {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />} Menu
      </button>
      <nav id="site-nav" aria-label="Main navigation" className={open ? 'expanded' : ''} onClick={event => {
        if ((event.target as Element).closest('a')) setOpen(false);
      }}>
        <a href={home || '#home'} aria-current={!guide && !active ? 'page' : undefined}>Home</a>
        <a href="/features" aria-current={active === 'features' ? 'page' : undefined}>Features</a>
        <a href="/about" aria-current={active === 'about' ? 'page' : undefined}>About Us</a>
        <button className="fg-search" aria-label="Search features" onClick={() => dialog.current?.showModal()}><Search aria-hidden="true" /></button>
        <a className="site-contact" href="/contact-us" aria-current={active === 'contact' ? 'page' : undefined}>Contact Us</a>
      </nav>
    </header>
    <dialog className="fg-dialog" ref={dialog} aria-label="Search features" onClose={() => setQuery('')}>
      <div><input type="search" aria-label="Search features" placeholder="Search features" autoFocus value={query} onChange={event => setQuery(event.target.value)} />
        <button aria-label="Close search" onClick={() => dialog.current?.close()}><X aria-hidden="true" /></button></div>
      {matches.map(item => <a key={item.id} onClick={() => { dialog.current?.close(); setOpen(false); }} href={'/features#' + item.id}><item.icon size={18} aria-hidden="true" />{item.name}</a>)}
      {!matches.length && <p role="status">No features found. Try another keyword.</p>}
    </dialog>
  </>;
}

export function ControlBand({ id, title = 'Thoughtful technology,', accent = 'Built for faster GWS control.', children }: { id?: string; title?: string; accent?: string; children: React.ReactNode }) {
  return <section id={id} className="control-band">
    <h2>{title}<br /><span>{accent}</span></h2>
    {children}
  </section>;
}

export default function App() {
  return <div className="site home-comp reference-home" id="home">
    <SiteHeader />
    <main id="main" tabIndex={-1}>
      <section className="hero">
        <div className="hero-copy"><h1>Make Workspace Management Feel Effortless</h1><p>{subhead}</p><Actions /></div>
        <img className="hero-stage"
          src="/product/acp-directory.png"
          width="3840" height="2166"
          alt="Employee directory with department filters, organizational units and account status" fetchPriority="high" />
      </section>
      <ControlBand id="about">
      <dl className="comp-stats">{stats.map(([value, label]) =>
        <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
      </ControlBand>
      <section className="comp-section comp-features" id="features">
        <div className="comp-intro"><h2>Manage email across teams</h2><p>A calmer way to take care of your Workspace.</p></div>
        <div className="comp-grid">{features.map(([title, copy, image], index) => <FeatureCard key={title} slug={image.replace('.jpg', '')} title={title} copy={copy} art={featureArt[index]} wide={index < 2} />)}</div>
      </section>
      <section className="comp-cta" id="pricing"><div className="comp-intro"><h2>Less Time Managing. More Time Moving Forward.</h2><p>Take care of everyday administrative tasks with less effort, fewer steps and more time for what matters</p></div><Actions /></section>
      <section className="comp-section comp-shared" id="shared-drives">
        <div className="comp-intro"><h2>Set up access from day one</h2><p>Assign shared drives and automate group access.</p></div>
        <div className="comp-grid">
          <FeatureCard title="Shared Drive" copy="Assign shared drives to teams and review individual access once the drives are authorized." art="drive" slug="shared-drives" wide />
          <FeatureCard title="Assignment Rules" copy="Configure no-code assignment rules so new employees automatically join designated spaces and groups on onboarding." art="assignment" slug="groups-and-spaces" wide />
        </div>
      </section>
      <FeatureFAQ title="A Little More Clarity, A Few Quick Answers" />
    </main>
    <SiteFooter />
  </div>;
}

export function SiteFooter() {
  return (
    <footer className="comp-footer" id="contact">
      <div className="comp-footer-grid">
        <div className="comp-footer-brand">
          <Logo href="/" />
          <p>Technology is a wondrous tool. We help you use it with enthusiasm and joy, so that each person feels more capable, happy and is able to add significant value at work.</p>
          <ul className="comp-policies">
            <li><a href="https://www.briotech.com/privacy-policy">Privacy Policy</a></li>
            <li><a href="https://www.briotech.com/terms-condition">Terms &amp; Condition</a></li>
            <li><a href="https://www.briotech.com/refund-policy">Refund Policy</a></li>
            <li><a href="https://www.briotech.com/wp-content/uploads/2026/05/Brio-Technologies-Security-and-Privacy-Policy.pdf">Security &amp; Privacy Policy</a></li>
          </ul>
        </div>
        <div className="comp-footer-links">
          <h2>Useful links</h2>
          <nav aria-label="Footer navigation"><a href="/">Home</a><a href="/features">Features</a><a href="/contact-us">Contact Us</a><a href="/about">About Us</a></nav>
          <img src="/product/home-socials.png" width="60" height="17" alt="LinkedIn, X and YouTube" />
        </div>
        <div className="comp-footer-contact">
          <h2>Contact</h2>
          <a href="tel:+18582752746">USA : +1 858 275 2746</a>
          <address>2093 Philadelphia Pike #2746 Claymont, DE 19703, USA</address>
          <small>© 2026 - Brio Inc.</small>
        </div>
      </div>
    </footer>
  );
}

export function FeatureFAQ({ title = 'Frequently asked questions', items = questions }: {
  title?: string;
  items?: readonly (readonly string[])[];
} = {}) {
  return (
      <section className="comp-section comp-faq" id="faq">
        <div className="comp-intro"><h2>{title}</h2><p>Answers about email, access, and rollout.</p></div>
        <div className="comp-questions">
          {items.map(([question, answer, id], index) => (
            <details id={id} key={question} open={index === 0}>
              <summary>{question}<Plus size={20} aria-hidden="true" /></summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>
  );
}

