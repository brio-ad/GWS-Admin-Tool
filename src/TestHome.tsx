import { useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight, Check, ChevronRight, Plus, Quote } from 'lucide-react';
import { features, headline, SiteFooter, SiteHeader, questions, stats, subhead } from './App';
import { moduleGroups, walkthroughs } from './feature-modules';
import './test-home.css';

const modules = moduleGroups.flatMap<(typeof moduleGroups)[number]['modules'][number]>(group => group.modules);
const get = (id: string) => modules.find(item => item.id === id)!;
const chapters = ['signatures', 'delegates', 'forwarding', 'email-recall'];
const teams = ['directory', 'shared-drives', 'groups-and-spaces'];
const workflows = [
  ['Onboarding', 'groups-and-spaces', 'New hire setup'],
  ['Team email', 'signatures', 'Signature rollout'],
  ['Inbox coverage', 'delegates', 'Mailbox handover'],
  ['Access review', 'users', 'Role changes'],
];

function Buttons() {
  return <div className="th-actions">
    <a className="th-button" href="/contact-us">Contact Us</a>
    <button className="th-button th-primary" type="button" disabled>Get Started</button>
  </div>;
}

function ProductTour() {
  const [active, setActive] = useState(chapters[0]);
  useEffect(() => {
    const panels = chapters.map(id => document.getElementById(id)!);
    const update = () => {
      let selected = chapters[0];
      for (const node of panels) if (node.getBoundingClientRect().top < innerHeight * .42) selected = node.id;
      setActive(selected);
    };
    update();
    window.addEventListener('scroll', update, {passive:true});
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);
  return <section id="product">
    <div className="th-pad">
      <small>How it works</small>
      <h2>Manage email across teams. <span>Set up signatures, share inbox access and route messages from one place.</span></h2>
    </div>
    <div className="th-tour">
      <nav aria-label="Email features">{chapters.map(id => <a key={id} href={'#'+id} aria-current={active === id ? 'location' : undefined}>{get(id).name}</a>)}</nav>
      <div>{chapters.map(id => {
        const item = get(id);
        const [title, copy] = features.find(([, , image]) => image === id+'.jpg')!;
        return <article id={id} key={id}>
            <h3>{title}. <span>{copy}</span></h3>
            <div className="th-demo">
              {id === 'signatures' || id === 'forwarding'
                ? <div className="th-crop"><img src={'/product/'+id+'.jpg'} alt="" loading="lazy"/></div>
                : <img src={'/product/'+item.image} alt="" loading="lazy"/>}
            </div>
            <a href={'/features#'+id}><b>Explore {item.name.toLowerCase()} <ArrowRight size={16}/></b></a>
        </article>;
      })}</div>
    </div>
  </section>;
}

export default function TestHome() {
  useEffect(() => {
    document.title = 'Brio | Homepage preview';
    const robot = document.createElement('meta');
    robot.name = 'robots';
    robot.content = 'noindex';
    document.head.append(robot);
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) {
        entry.target.classList.add('th-seen');
        observer.unobserve(entry.target);
      }
    }, {threshold: .05});
    document.querySelectorAll('.th-demo, .th-trio > article, .th-stats div, .th-spotlight, .th-banner').forEach(el => observer.observe(el));
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView({behavior:'instant'});
    return () => { observer.disconnect(); robot.remove(); };
  }, []);
  return <div className="home-comp th" id="home">
    <SiteHeader />
    <main id="main" tabIndex={-1}>
      <section className="th-hero">
        <a className="th-news" href="/features#groups-and-spaces"><strong>Onboarding</strong> Explore assignment rules <ChevronRight size={14}/></a>
        <h1>{headline}</h1>
        <p>{subhead}</p>
        <Buttons />
        <a className="th-note" href="/features">See all {modules.length} features <ArrowRight size={14}/></a>
        <div className="th-sky">
          <div className="th-browser">
            <div><i/><i/><i/>Employee directory</div>
            <img src="/product/directory-overview.jpg" width="2528" height="1426" alt="Explore the employee directory and its team filters" fetchPriority="high"/>
          </div>
          <a className="th-float" href="/features#groups-and-spaces">
            <b><Check size={18}/> Assignment rules <ArrowUpRight size={16}/></b>
            <p>New hires in Engineering join the team group and project space.</p>
            <span>Engineering</span><span>Project space</span>
          </a>
        </div>
        <p className="th-trust">Supporting 60,000+ users across 600+ businesses</p>
        <div className="th-strip">{['directory','signatures','delegates','shared-drives','history'].map(id=>{
          const item=get(id);
          return <a key={id} href={'/features#'+id}><item.icon size={22}/>{item.name}</a>;
        })}</div>
      </section>
      <ProductTour />
      <dl className="th-stats">{stats.map(([value,label])=><div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
      <section className="th-spotlight">
        <div>
          <small>Vacation Responder</small>
          <h3>Keep requests moving. <span>{features[1][1]}</span></h3>
          {walkthroughs.vacation.steps.map(([title,copy])=><div key={title}><Check size={16}/><div><strong>{title}</strong><p>{copy}</p></div></div>)}
          <a href="/features#vacation"><b>Explore vacation replies <ArrowRight size={16}/></b></a>
        </div>
        <section className="th-preview"><img src="/product/vacation-art.png" alt="" loading="lazy"/></section>
      </section>
      <section className="th-pad">
        <small>People and access</small>
        <div className="th-split"><h2>Set up access from day one. <span>Assign shared drives and automate group access.</span></h2><a href="/features"><b>All features <ArrowRight size={16}/></b></a></div>
        <div className="th-trio">{teams.map(id=>{
          const item=get(id);
          return <article key={id}>
            <div><img src={'/product/'+item.image} alt="" loading="lazy"/></div>
            <a href={'/features#'+id}><b><item.icon size={17}/>{item.name}<ArrowUpRight size={16}/></b></a>
            <p>{item.copy}</p>
          </article>;
        })}</div>
      </section>
      <section className="th-pad th-center" id="about">
        <Quote size={34} aria-hidden="true"/>
        <h2>Technology is a wondrous tool. <span>We help you use it with enthusiasm and joy, so that each person feels more capable, happy and is able to add significant value at work.</span></h2>
        <p>Brio Technologies</p>
      </section>
      <section className="th-pad th-center" id="pricing">
        <small>Pricing</small>
        <h2>Plan your rollout. <span>Talk to sales about your setup and pricing.</span></h2>
        <div className="th-plans">{workflows.map(([title,id,label])=><div key={id}>
          <strong>{title}</strong><p>{label}</p>
          <a className="th-button th-primary" href={'/features#'+id}>View feature</a>
          {walkthroughs[id as keyof typeof walkthroughs].steps.map(([step])=><div key={step}><Check size={15}/>{step}</div>)}
        </div>)}</div>
        <a href="/contact-us"><b>Contact Us <ArrowRight size={16}/></b></a>
      </section>
      <section className="th-pad th-faq" id="questions">
        <div><small>Questions</small><h2>Frequently asked questions</h2><p>Answers about email, access, and rollout.</p><a className="th-button" href="/contact-us">Contact Us</a></div>
        <div>{questions.map(([q,a])=><details name="test-faq" key={q}><summary>{q}<Plus size={19}/></summary><p>{a}</p></details>)}</div>
      </section>
      <section className="th-pad th-more">
        <small>Administration</small>
        <h2>Keep records current. <span>Review access and track changes.</span></h2>
        {['history','shared-contacts','domains','users'].map(id=>{
          const item=get(id);
          return <a href={'/features#'+id} key={id}><b>{item.name}</b><p>{item.copy}</p><div><item.icon size={32}/></div></a>;
        })}
      </section>
      <section className="th-banner"><h2>Where would you start?</h2><p>Explore the features or talk through your setup with our team.</p><Buttons/></section>
    </main>
    <SiteFooter />
  </div>;
}
