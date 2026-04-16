import React, { useState } from 'react';

const links = [
  { icon: '📧', label: 'Email',    value: 'rycanmark@gmail.com'          },
  { icon: '🐙', label: 'GitHub',   value: 'github.com/Rycutie'      },
  { icon: '🎓', label: 'Status', value: 'College Student (Beginner Web Developer)' },
  { icon: '📍', label: 'Location', value: 'Baguio City, Philippines'  },
];

const validate = ({ name, email, message }) => {
  const e = {};
  if (!name.trim())    e.name    = 'Please enter your name.';
  if (!email.trim())   e.email   = 'Please enter your email address.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
                       e.email   = 'Please enter a valid email address.';
  if (!message.trim()) e.message = 'Please write a message.';
  return e;
};

const Contact = () => {
  const [form, setForm]       = useState({ name: '', email: '', message: '' });
  const [errors, setErrors]   = useState({});
  const [sent, setSent]       = useState(false);

  const handleChange = e => {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
    setErrors(er => ({ ...er, [name]: '' }));
  };

  const handleSubmit = e => {
    e.preventDefault();
    const errs = validate(form);
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setSent(true);
  };

  const handleReset = () => {
    setForm({ name: '', email: '', message: '' });
    setErrors({});
    setSent(false);
  };

  return (
    <section id="contact" className="my-12">
      <div className="flex items-center gap-4 mb-6 fade-up">
        <span className="gold-text text-xl">✦</span>
        <div>
          <p className="sec-label">Get in Touch</p>
          <h2 className="sec-heading gold-shine">Contact</h2>
        </div>
        <span className="gold-text text-xl">✦</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

        {/* ── Info panel ───────────────────── */}
        <div className="panel p-7 fade-up delay-1">
          <span data-corner="tl" /><span data-corner="tr" />
          <span data-corner="bl" /><span data-corner="br" />

          <p className="display font-bold text-sm tracking-widest mb-1" style={{ color: 'var(--gold)' }}>
            Let's Connect
          </p>
          <p className="text-base leading-relaxed mb-5" style={{ color: 'var(--text-mute)' }}>
            Whether you have a project in mind, a question to ask, or just want to say hello —
            I'd love to hear from you.
          </p>

          <div className="divider"><span className="divider-symbol">◆</span></div>

          <div className="mt-4 flex flex-col gap-4">
            {links.map(l => (
              <div key={l.label} className="flex items-start gap-3">
                <span className="text-base w-5 text-center flex-shrink-0">{l.icon}</span>
                <div>
                  <p className="display text-xs tracking-widest" style={{ color: 'rgba(200,168,75,.55)', textTransform:'uppercase' }}>
                    {l.label}
                  </p>
                  <p className="text-base mt-0.5" style={{ color: 'rgba(232,220,200,.85)' }}>{l.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Form panel ───────────────────── */}
        <div className="panel p-7 fade-up delay-2">
          <span data-corner="tl" /><span data-corner="tr" />
          <span data-corner="bl" /><span data-corner="br" />

          {sent ? (
            <div className="flex flex-col items-center justify-center text-center h-full gap-4 py-6">
              <span className="float-anim text-5xl">✉️</span>
              <p className="display font-bold text-base tracking-widest gold-shine">Message Sent!</p>
              <p className="text-base leading-relaxed" style={{ color: 'var(--text-mute)' }}>
                Thank you for reaching out.<br />I'll get back to you as soon as possible.
              </p>
              <button className="btn-gold mt-2" onClick={handleReset}>Send Another</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
              {[
                { id:'name',    label:'Your Name',      type:'text',  ph:'Jane Doe'             },
                { id:'email',   label:'Email Address',  type:'email', ph:'jane@example.com'     },
              ].map(f => (
                <div key={f.id}>
                  <label className="display text-xs tracking-widest block mb-1"
                    style={{ color: 'rgba(200,168,75,.58)', textTransform:'uppercase' }}>
                    {f.label}
                  </label>
                  <input
                    className="field"
                    type={f.type} name={f.id} id={f.id}
                    placeholder={f.ph}
                    value={form[f.id]} onChange={handleChange}
                  />
                  {errors[f.id] && <p className="err">⚠ {errors[f.id]}</p>}
                </div>
              ))}

              <div>
                <label className="display text-xs tracking-widest block mb-1"
                  style={{ color: 'rgba(200,168,75,.58)', textTransform:'uppercase' }}>
                  Message
                </label>
                <textarea
                  className="field" name="message" id="message"
                  rows={5} placeholder="What would you like to discuss?"
                  value={form.message} onChange={handleChange}
                  style={{ resize: 'vertical', minHeight: 100 }}
                />
                {errors.message && <p className="err">⚠ {errors.message}</p>}
              </div>

              <button className="btn-gold self-start" type="submit">✦ Send Message</button>
            </form>
          )}
        </div>

      </div>
    </section>
  );
};

export default Contact;