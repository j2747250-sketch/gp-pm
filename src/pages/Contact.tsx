import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Clock, Mail, MessageCircle, Send } from 'lucide-react';
import { asset } from '../lib/asset';
import { usePageMeta } from '../lib/seo';
import { useStore } from '../store/StoreContext';
import { PageHero } from '../components/Layout';
import { Reveal } from '../components/ui';

const SUBJECTS = ['Order help', 'Product question', 'Shipping & returns', 'GST invoice', 'Bulk & gifting', 'Something else'];

export default function ContactPage() {
  usePageMeta(
    'Contact Us — GREEN PLUM',
    'Questions about Green Plum cookware, an order or an invoice? Message us on WhatsApp or send us a note. We usually reply within one business day.',
  );
  const { settings, addMessage, notify } = useStore();
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: SUBJECTS[0], message: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);

  const update = (key: keyof typeof form, value: string) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: '' }));
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (form.name.trim().length < 2) next.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = 'Please enter a valid email address.';
    if (form.phone.trim() && !/^[+]?[\d\s-]{10,15}$/.test(form.phone.trim())) next.phone = 'Please enter a valid phone number or leave it blank.';
    if (form.message.trim().length < 10) next.message = 'Please add a little more detail (at least 10 characters).';
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    addMessage({
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      subject: form.subject,
      message: form.message.trim(),
    });
    notify('Message received', 'Thank you for writing to Green Plum.');
    setDone(true);
  };

  return (
    <>
      <PageHero
        eyebrow="We’re here to help"
        title="Contact Us"
        copy="A question about a piece, an order or an invoice? Send us a note or message us on WhatsApp. We usually reply within one business day."
        crumb={[{ label: 'Contact Us' }]}
      />

      <section className="bg-ivory py-14 lg:py-20">
        <div className="container-x grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            {done ? (
              <Reveal>
                <div className="flex min-h-[420px] flex-col items-start justify-center rounded-[3px] border border-line bg-[#fbf8f2] p-7 sm:p-10">
                  <span className="grid h-14 w-14 place-items-center rounded-full bg-forest-800 text-ivory">
                    <Check className="h-5 w-5" strokeWidth={2} />
                  </span>
                  <span className="eyebrow mt-6 text-champagne-dark">Message noted</span>
                  <h2 className="mt-4 font-display text-[clamp(2.1rem,3.6vw,3.2rem)] leading-none text-forest-900">
                    Thank you, {form.name.split(' ')[0] || 'friend'}.
                  </h2>
                  <p className="mt-4 max-w-lg text-[13.5px] leading-[1.85] text-muted">
                    Your message has been saved with the subject “{form.subject}”. For the fastest reply, message us on
                    WhatsApp with your order number if you have one.
                  </p>
                  <p className="mt-3 max-w-lg text-[11.5px] leading-relaxed text-muted/80">
                    Preview note: this contact form stores messages in your browser. Connect it to your helpdesk or
                    email service before launch.
                  </p>
                  <div className="mt-7 flex flex-wrap gap-3">
                    <a href={`https://wa.me/${settings.supportWhatsapp}`} target="_blank" rel="noreferrer" className="btn btn-primary btn-sm">
                      <MessageCircle className="h-3.5 w-3.5" strokeWidth={1.6} /> Chat on WhatsApp
                    </a>
                    <button type="button" onClick={() => { setDone(false); setForm({ name: '', email: '', phone: '', subject: SUBJECTS[0], message: '' }); }} className="btn btn-outline btn-sm">
                      Send another message
                    </button>
                  </div>
                </div>
              </Reveal>
            ) : (
              <Reveal>
                <form onSubmit={submit} noValidate className="rounded-[3px] border border-line bg-[#fbf8f2] p-6 sm:p-8 lg:p-10">
                  <span className="eyebrow no-rule text-champagne-dark">Send a message</span>
                  <h2 className="mt-3 font-display text-[2.2rem] leading-none text-forest-900">How can we help?</h2>
                  <div className="mt-7 grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="ct-name" className="field-label">Full name</label>
                      <input id="ct-name" className="field" value={form.name} onChange={(e) => update('name', e.target.value)} autoComplete="name" aria-invalid={Boolean(errors.name)} />
                      {errors.name ? <p className="field-error">{errors.name}</p> : null}
                    </div>
                    <div>
                      <label htmlFor="ct-email" className="field-label">Email address</label>
                      <input id="ct-email" type="email" className="field" value={form.email} onChange={(e) => update('email', e.target.value)} autoComplete="email" aria-invalid={Boolean(errors.email)} />
                      {errors.email ? <p className="field-error">{errors.email}</p> : null}
                    </div>
                    <div>
                      <label htmlFor="ct-phone" className="field-label">Mobile number <span className="font-normal normal-case tracking-normal text-muted">(optional)</span></label>
                      <input id="ct-phone" type="tel" className="field" value={form.phone} onChange={(e) => update('phone', e.target.value)} autoComplete="tel" aria-invalid={Boolean(errors.phone)} />
                      {errors.phone ? <p className="field-error">{errors.phone}</p> : null}
                    </div>
                    <div>
                      <label htmlFor="ct-subject" className="field-label">Subject</label>
                      <select id="ct-subject" className="field" value={form.subject} onChange={(e) => update('subject', e.target.value)}>
                        {SUBJECTS.map((s) => <option key={s}>{s}</option>)}
                      </select>
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="ct-message" className="field-label">Your message</label>
                      <textarea id="ct-message" rows={6} className="field" value={form.message} onChange={(e) => update('message', e.target.value)} placeholder="Tell us a little about your question. Include your order number if it is about an order." aria-invalid={Boolean(errors.message)} />
                      {errors.message ? <p className="field-error">{errors.message}</p> : null}
                    </div>
                  </div>
                  <button type="submit" className="btn btn-primary mt-6 w-full sm:w-auto">
                    <Send className="h-3.5 w-3.5" strokeWidth={1.7} /> Send message
                  </button>
                  <p className="mt-3 text-[11px] leading-relaxed text-muted">
                    We use your details only to answer this query and never sell them.
                  </p>
                </form>
              </Reveal>
            )}
          </div>

          <div className="space-y-4 lg:col-span-5">
            <Reveal>
              <div className="relative h-[240px] overflow-hidden rounded-[3px] bg-forest-900 sm:h-[300px]">
                <img src={asset('images/casserole-lifestyle.webp')} alt="A Green Plum casserole served on a marble dining table" loading="lazy" className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-950/80 via-forest-950/10 to-transparent" />
                <div className="absolute inset-x-6 bottom-6 text-ivory">
                  <span className="text-[9px] font-bold uppercase tracking-[0.22em] text-champagne-light">Real people, real help</span>
                  <p className="mt-2 font-display text-[1.9rem] leading-[1.02]">A question about a piece? We’re here.</p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.06}>
              <a href={`https://wa.me/${settings.supportWhatsapp}`} target="_blank" rel="noreferrer" className="group flex items-center gap-4 rounded-[3px] border border-line bg-[#fbf8f2] p-5 transition-colors hover:border-forest-700/40">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-forest-800 text-ivory">
                  <MessageCircle className="h-[19px] w-[19px]" strokeWidth={1.5} />
                </span>
                <span className="flex-1">
                  <span className="block text-[10px] font-bold uppercase tracking-[0.18em] text-champagne-dark">WhatsApp support</span>
                  <span className="mt-1 block font-display text-[1.45rem] leading-none text-forest-900">Message us on WhatsApp</span>
                  <span className="mt-1 block text-[11.5px] text-muted">The fastest way to reach the team</span>
                </span>
                <ArrowRight className="h-4 w-4 text-muted transition-transform duration-500 group-hover:translate-x-1" />
              </a>
            </Reveal>

            <Reveal delay={0.1}>
              <a href={`mailto:${settings.supportEmail}`} className="group flex items-center gap-4 rounded-[3px] border border-line bg-[#fbf8f2] p-5 transition-colors hover:border-forest-700/40">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-champagne/50 text-champagne-dark">
                  <Mail className="h-[19px] w-[19px]" strokeWidth={1.5} />
                </span>
                <span className="flex-1">
                  <span className="block text-[10px] font-bold uppercase tracking-[0.18em] text-champagne-dark">Email</span>
                  <span className="mt-1 block break-all font-display text-[1.45rem] leading-none text-forest-900">{settings.supportEmail}</span>
                  <span className="mt-1 block text-[11.5px] text-muted">We usually reply within one business day</span>
                </span>
              </a>
            </Reveal>

            <Reveal delay={0.14}>
              <div className="flex items-start gap-4 rounded-[3px] border border-line bg-[#fbf8f2] p-5">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-champagne/50 text-champagne-dark">
                  <Clock className="h-[19px] w-[19px]" strokeWidth={1.5} />
                </span>
                <div>
                  <span className="block text-[10px] font-bold uppercase tracking-[0.18em] text-champagne-dark">Support hours</span>
                  <p className="mt-1 font-display text-[1.45rem] leading-none text-forest-900">{settings.supportHours}</p>
                  <p className="mt-1.5 text-[11.5px] leading-relaxed text-muted">Messages sent outside these hours are answered on the next working day.</p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.18}>
              <div className="rounded-[3px] border border-dashed border-sand-dark p-5 text-[12px] leading-relaxed text-muted">
                Looking for a quick answer? Read the <Link to="/#faq" className="font-semibold text-forest-800 underline underline-offset-2">frequently asked questions</Link> about Triply construction, care, delivery and invoices. You can also <Link to="/track" className="font-semibold text-forest-800 underline underline-offset-2">track an order</Link>.
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
