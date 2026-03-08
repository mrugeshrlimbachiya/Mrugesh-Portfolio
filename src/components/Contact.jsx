import React, { useState } from 'react';
import useReveal from '../hooks/useReveal';
import './Contact.css';

const SOCIALS = [
  { label: 'LinkedIn', icon: '💼', href: 'https://www.linkedin.com/in/mrugesh-limbachiya/', handle: '/mrugesh-limbachiya' },
  { label: 'GitHub',   icon: '🐙', href: 'https://github.com/mrugeshrlimbachiya',         handle: '@mrugeshrlimbachiya' },
  { label: 'Medium',   icon: '✍️', href: 'https://medium.com/@mrugeshrlimbachiya',                   handle: '@mrugeshrlimbachiya' },
  { label: 'Fiverr', icon: '🟢', href: 'https://www.fiverr.com/s/38QXY5k', handle: 'Freelance Profile' },
  { label: 'Upwork', icon: '🔵', href: 'https://www.upwork.com/freelancers/~012e28d512247b11ec', handle: 'Freelance Profile' },
];

const INITIAL = { name: '', email: '', subject: '', message: '' };

function validate(fields) {
  const errors = {};
  if (!fields.name.trim())                                    errors.name    = 'Name is required';
  if (!fields.email.trim())                                   errors.email   = 'Email is required';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) errors.email   = 'Enter a valid email';
  if (!fields.message.trim())                                 errors.message = 'Message is required';
  else if (fields.message.trim().length < 20)                 errors.message = 'Message must be at least 20 characters';
  return errors;
}

export default function Contact() {
  const { ref, visible } = useReveal();
  const [fields,  setFields]  = useState(INITIAL);
  const [errors,  setErrors]  = useState({});
  const [status,  setStatus]  = useState('idle'); // idle | loading | success | error
  const [touched, setTouched] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFields((prev) => ({ ...prev, [name]: value }));
    if (touched[name]) {
      const errs = validate({ ...fields, [name]: value });
      setErrors((prev) => ({ ...prev, [name]: errs[name] }));
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const errs = validate(fields);
    setErrors((prev) => ({ ...prev, [name]: errs[name] }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const allTouched = { name: true, email: true, subject: true, message: true };
    setTouched(allTouched);
    const errs = validate(fields);
    setErrors(errs);
    if (Object.keys(errs).length) return;

    setStatus('loading');
    try {
      // ── Replace this with your real API endpoint (EmailJS / Formspree / custom) ──
      // Example using Formspree:
      const res = await fetch('https://formspree.io/f/xqeyapaz', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(fields),
      });
      if (!res.ok) throw new Error('Submission failed');

      // Simulate network delay for demo:
      await new Promise((r) => setTimeout(r, 1500));
      setStatus('success');
      setFields(INITIAL);
      setTouched({});
    } catch {
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="section contact">
      <div className="container">
        <div className="section-header">
          <p className="section-label">Contact</p>
          <h2 className="section-title">Let&apos;s <span>work together</span></h2>
          <p className="contact__subtitle">
            Interested in collaborating, discussing an opportunity, or building something impactful?
            Feel free to reach out — I typically respond within 24 hours.
          </p>
        </div>

        <div className={`contact__grid reveal ${visible ? 'visible' : ''}`} ref={ref}>
          {/* Left — Info */}
          <div className="contact__info">
            <div className="contact__info-card card">
              <h3 className="contact__info-heading">Get in touch</h3>
              <p className="contact__info-text">
                I'm open to freelance projects, consulting work, and full-time
                software engineering opportunities. If you're building scalable
                systems or fintech products, I'd love to connect.
              </p>

              <div className="contact__email-block">
                <div className="contact__email-item">
                  <p className="contact__email-label">Prefer email?</p>
                  <a href="mailto:mrugeshrlimbachiya@gmail.com" className="contact__email">
                    mrugeshrlimbachiya@gmail.com
                  </a>
                </div>

                <div className="contact__email-item">
                  <p className="contact__email-label">Phone</p>
                  <a href="tel:+917045539130" className="contact__email">
                    +91 70455 39130
                  </a>
                </div>
              </div>

              {/* Social links */}
              <div className="contact__socials">
                <p className="contact__socials-label">Find me on</p>
                {SOCIALS.map(({ label, icon, href, handle }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact__social-link"
                    aria-label={`${label} — ${handle}`}
                  >
                    <span className="contact__social-icon" aria-hidden="true">{icon}</span>
                    <div>
                      <span className="contact__social-name">{label}</span>
                      <span className="contact__social-handle">{handle}</span>
                    </div>
                    <span className="contact__social-arrow" aria-hidden="true">↗</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right — Form */}
          <div className="contact__form-wrap">
            {status === 'success' ? (
              <div className="contact__success card">
                <div className="contact__success-icon" aria-hidden="true">✅</div>
                <h3>Message sent!</h3>
                <p>Thanks for reaching out! I&apos;ll review your message and get back to you within 24 hours.</p>
                <button className="btn btn-outline" onClick={() => setStatus('idle')}>
                  Send another
                </button>
              </div>
            ) : (
              <form className="contact__form card" onSubmit={handleSubmit} noValidate>
                <h3 className="contact__form-heading">Send a message</h3>

                {/* Name + Email */}
                <div className="contact__row">
                  <div className={`contact__field ${errors.name ? 'has-error' : touched.name && !errors.name ? 'is-valid' : ''}`}>
                    <label htmlFor="name" className="contact__label">Name <span aria-hidden="true">*</span></label>
                    <input
                      id="name" name="name" type="text"
                      className="contact__input"
                      placeholder="Your full name"
                      value={fields.name}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      aria-required="true"
                      aria-describedby={errors.name ? 'name-error' : undefined}
                    />
                    {errors.name && <p id="name-error" className="contact__error" role="alert">{errors.name}</p>}
                  </div>

                  <div className={`contact__field ${errors.email ? 'has-error' : touched.email && !errors.email ? 'is-valid' : ''}`}>
                    <label htmlFor="email" className="contact__label">Email <span aria-hidden="true">*</span></label>
                    <input
                      id="email" name="email" type="email"
                      className="contact__input"
                      placeholder="you@example.com"
                      value={fields.email}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      aria-required="true"
                      aria-describedby={errors.email ? 'email-error' : undefined}
                    />
                    {errors.email && <p id="email-error" className="contact__error" role="alert">{errors.email}</p>}
                  </div>
                </div>

                {/* Subject */}
                <div className="contact__field">
                  <label htmlFor="subject" className="contact__label">Subject</label>
                  <input
                    id="subject" name="subject" type="text"
                    className="contact__input"
                    placeholder="What's this about?"
                    value={fields.subject}
                    onChange={handleChange}
                    onBlur={handleBlur}
                  />
                </div>

                {/* Message */}
                <div className={`contact__field ${errors.message ? 'has-error' : touched.message && !errors.message ? 'is-valid' : ''}`}>
                  <label htmlFor="message" className="contact__label">Message <span aria-hidden="true">*</span></label>
                  <textarea
                    id="message" name="message"
                    className="contact__textarea"
                    placeholder="Tell me about your project, collaboration idea, or opportunity..."
                    rows={5}
                    value={fields.message}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-required="true"
                    aria-describedby={errors.message ? 'message-error' : undefined}
                  />
                  {errors.message && <p id="message-error" className="contact__error" role="alert">{errors.message}</p>}
                </div>

                {/* Submit */}
                {status === 'error' && (
                  <p className="contact__error contact__form-error" role="alert">
                    Something went wrong. Please try again or email me directly.
                  </p>
                )}
                <button
                  type="submit"
                  className="btn btn-primary contact__submit"
                  disabled={status === 'loading'}
                  aria-busy={status === 'loading'}
                >
                  {status === 'loading' ? (
                    <>
                      <span className="contact__spinner" aria-hidden="true" />
                      Sending...
                    </>
                  ) : (
                    <>Send Message →</>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
