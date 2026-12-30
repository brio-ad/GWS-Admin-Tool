import { useEffect, useState, type FormEvent } from 'react';
import { Mail, Phone } from 'lucide-react';
import { SiteFooter, SiteHeader } from './App';
import { moduleGroups } from './feature-modules';
import './contact.css';

const inbox = 'sales@example.com';

export function Contact() {
  const [draft, setDraft] = useState('');
  const [status, setStatus] = useState('');
  useEffect(() => { document.title = 'Contact Us | GWS Admin Tools'; }, []);

  function prepareEmail(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = 'GWS Admin Tools — ' + data.get('Enquiry');
    const body = Array.from(data, ([key, value]) =>
      String(value).trim() ? key + ': ' + String(value).trim() : ''
    ).filter(Boolean).join('\r\n');
    setDraft(body);
    setStatus('Send the draft in your email app. If it didn’t open, copy the message below and email ' + inbox + '.');
    location.href = 'mailto:' + inbox + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  }

  return <div className="site home-comp page-contact">
    <SiteHeader guide active="contact" />
    <main id="main" tabIndex={-1}>
      <section className="contact-title">
        <h1>Let’s talk about GWS Admin Tools</h1>
        <p>Ask about installation, get help with a feature, or plan a rollout for your team.</p>
      </section>
      <div className="enquiry">
        <aside>
          <div><h2>Talk to Brio</h2><p>Call or email our team directly.</p></div>
          <div className="direct-contact">
            <a href="tel:+18582752746"><Phone aria-hidden="true" />+1 858 275 2746</a>
            <a href={'mailto:' + inbox}><Mail aria-hidden="true" />{inbox}</a>
            <div><p>Brio Inc.<br />2093 Philadelphia Pike #2746<br />Claymont, DE 19703, USA</p></div>
          </div>
        </aside>
        <form onSubmit={prepareEmail} onInput={() => setDraft('')} aria-labelledby="contact-form-title">
          <div className="form-intro"><h2 id="contact-form-title">How can we help?</h2><p>Fill in the details below to prepare an email to our team.</p></div>
          <label>First name<input name="First name" autoComplete="given-name" required pattern=".*\S.*" maxLength={60} /></label>
          <label>Last name (optional)<input name="Last name" autoComplete="family-name" maxLength={60} /></label>
          <label>Work email<input name="Email" type="email" autoComplete="email" required maxLength={120} /></label>
          <label>Phone (optional)<input name="Phone" type="tel" autoComplete="tel" maxLength={25} /></label>
          <label>Company<input name="Company" autoComplete="organization" required pattern=".*\S.*" maxLength={100} /></label>
          <label>Workspace users (optional)<input name="Workspace users" type="number" min="1" step="1" /></label>
          <label>Enquiry type<select name="Enquiry" required defaultValue="">
            <option value="" disabled>Select a topic</option>
            <option>Product demo</option><option>Installation and setup</option>
            <option>Team rollout</option><option>Technical support</option><option>General enquiry</option>
          </select></label>
          <label>Feature (optional)<select name="Feature">
            <option value="">Select a feature</option>
            {moduleGroups.map(group => group.modules.map(item => <option key={item.id}>{item.name}</option>))}
          </select></label>
          <label className="message">Message<textarea name="Message" required maxLength={1000} rows={4}
            onChange={e => e.target.setCustomValidity(e.target.value.trim() ? '' : 'Please enter a message.')}
            placeholder="What are you trying to do, and where do you need help?" /></label>
          <div className="form-end"><a href="https://www.briotech.com/privacy-policy/">Privacy policy</a><button type="submit">Submit</button></div>
          {draft && <div className="handoff" ref={node => { node?.scrollIntoView({block:'nearest'}); }}>
            <p role="status">{status}</p>
            <textarea aria-label="Email draft" readOnly rows={5} value={draft} />
            <button type="button" onClick={async () => {
              try {
                await navigator.clipboard.writeText(draft);
                setStatus('Message copied. Paste it into an email to ' + inbox + '.');
              } catch { setStatus('Select the draft and copy it manually.'); }
            }}>Copy message</button>
          </div>}
        </form>
      </div>
    </main>
    <SiteFooter />
  </div>;
}
