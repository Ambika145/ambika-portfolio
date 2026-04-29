import { useRef, useState } from 'react';
import Reveal from './Reveal.jsx';
import { api } from '../api.js';
import useMagnetic from '../hooks/useMagnetic.js';

const initial = { name: '', email: '', subject: '', message: '' };

export default function Contact({ profile }) {
  const [form, setForm] = useState(initial);
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState(null);
  const submitRef = useRef(null);
  useMagnetic(submitRef, 0.18);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    setError(null);
    try {
      await api.sendContact(form);
      setStatus('sent');
      setForm(initial);
      setTimeout(() => setStatus('idle'), 3500);
    } catch (err) {
      setStatus('idle');
      const fieldErrors = err.body?.errors;
      setError(
        fieldErrors
          ? Object.entries(fieldErrors).map(([k, v]) => `${k}: ${v}`).join(' · ')
          : 'Could not send message. Please try again.'
      );
    }
  };

  const linkedinHandle = (profile?.linkedin || '').replace(/^https?:\/\/(www\.)?linkedin\.com\/in\//, '');
  const githubHandle = (profile?.github || '').replace(/^https?:\/\/(www\.)?github\.com\//, '');

  const channels = [
    profile?.email && { kind: 'email', icon: '✉', label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
    profile?.linkedin && { kind: 'linkedin', icon: '◊', label: 'LinkedIn', value: linkedinHandle, href: profile.linkedin },
    profile?.github && { kind: 'github', icon: '◉', label: 'GitHub', value: githubHandle, href: profile.github },
    profile?.phone && { kind: 'phone', icon: '☏', label: 'Phone', value: profile.phone, href: `tel:${profile.phone.replace(/\s+/g, '')}` }
  ].filter(Boolean);

  return (
    <section id="contact" className="section contact">
      <div className="ambient ambient--accent ambient--contact" aria-hidden="true" />
      <span className="section__index" aria-hidden="true">06</span>
      <div className="section__inner">
        <Reveal>
          <div className="eyebrow"><span>06</span> Contact</div>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="display-1">
            Let's build <em>something</em> together.
          </h2>
        </Reveal>

        <div className="contact__grid">
          <Reveal delay={0.1}>
            <div className="contact__channels">
              <p className="contact__intro">
                Open to full-time roles, contract work, and the occasional good
                conversation about systems design. Drop a line — I read everything.
              </p>
              <ul className="channel-list">
                {channels.map((c) => (
                  <li key={c.kind}>
                    <a
                      href={c.href}
                      target={c.kind === 'email' || c.kind === 'phone' ? undefined : '_blank'}
                      rel="noreferrer"
                      className="link-underline"
                    >
                      <span className="channel-list__icon">{c.icon}</span>
                      <span className="channel-list__text">
                        <span className="channel-list__label">{c.label}</span>
                        <span className="channel-list__value">{c.value}</span>
                      </span>
                      <span className="channel-list__arrow">↗</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <form className="contact__form" onSubmit={handleSubmit}>
              <header className="contact__form-head">
                <span>Send a message</span>
                <span className="contact__form-id">/06 — direct line</span>
              </header>

              <div className="field-row">
                <FloatingField id="cf-name" label="Your name" name="name" value={form.name} onChange={handleChange} required />
                <FloatingField id="cf-email" label="Your email" name="email" type="email" value={form.email} onChange={handleChange} required />
              </div>
              <FloatingField id="cf-subject" label="Subject" name="subject" value={form.subject} onChange={handleChange} required />
              <FloatingField
                id="cf-message"
                label="Message"
                name="message"
                value={form.message}
                onChange={handleChange}
                required
                multiline
              />

              <button
                ref={submitRef}
                type="submit"
                className={`btn btn--primary btn--full btn--magnetic${status === 'sent' ? ' is-sent' : ''}`}
                disabled={status !== 'idle'}
              >
                {status === 'idle' && <><span>Send message</span><span className="btn__arrow">→</span></>}
                {status === 'sending' && <span>Sending…</span>}
                {status === 'sent' && <span>✓ Delivered — thank you</span>}
              </button>
              {error && <p className="form-error">{error}</p>}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function FloatingField({ id, label, name, type = 'text', value, onChange, required, multiline = false }) {
  const filled = value && value.length > 0 ? ' is-filled' : '';
  return (
    <div className={`field-floating${filled}${multiline ? ' field-floating--multiline' : ''}`}>
      {multiline ? (
        <textarea
          id={id}
          name={name}
          value={value}
          onChange={onChange}
          required={required}
          rows="5"
          placeholder=" "
        />
      ) : (
        <input
          id={id}
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          required={required}
          placeholder=" "
          autoComplete="off"
        />
      )}
      <label htmlFor={id}>{label}</label>
      <span className="field-floating__bar" aria-hidden="true" />
    </div>
  );
}
