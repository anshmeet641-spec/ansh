import { useState } from 'react';
import { CheckCircle2, Clock, Mail, MapPin, Phone, Send } from 'lucide-react';

const CONTACT_INFO = [
  { icon: MapPin, label: 'Showroom', value: '42 Velocity Avenue, Motor District, Mumbai 400001' },
  { icon: Phone, label: 'Phone', value: '+91 98765 43210' },
  { icon: Mail, label: 'Email', value: 'sales@anshbikes.com' },
  { icon: Clock, label: 'Hours', value: 'Mon – Sat · 9:00 AM – 8:00 PM' },
];

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', bike: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  const inputClass =
    'w-full rounded-md border border-white/10 bg-neutral-950 px-4 py-3 text-sm text-white placeholder-neutral-500 outline-none transition-colors focus:border-red-500';

  return (
    <section id="contact" className="border-t border-white/10 bg-neutral-900/50 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="reveal">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-red-500">
              Get in Touch
            </p>
            <h2
              className="mt-3 text-3xl font-bold text-white sm:text-4xl"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Book a Test Ride
            </h2>
            <p className="mt-3 max-w-md leading-relaxed text-neutral-400">
              Visit our showroom or drop us a message — our team will have your dream bike
              fueled up and waiting.
            </p>

            <div className="mt-10 space-y-5">
              {CONTACT_INFO.map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-red-600/30 bg-red-600/10">
                    <Icon className="h-5 w-5 text-red-500" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-neutral-400">
                      {label}
                    </p>
                    <p className="mt-0.5 text-sm text-white">{value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="reveal reveal-delay-1">
            {sent ? (
              <div className="flex h-full flex-col items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-12 text-center">
                <CheckCircle2 className="h-14 w-14 text-emerald-500" />
                <h3 className="mt-4 text-xl font-bold text-white">Message Sent</h3>
                <p className="mt-2 max-w-sm text-sm leading-relaxed text-neutral-400">
                  Thanks, {form.name || 'rider'}! Our team will get back to you within 24 hours
                  to schedule your visit.
                </p>
                <button
                  onClick={() => {
                    setSent(false);
                    setForm({ name: '', email: '', bike: '', message: '' });
                  }}
                  className="mt-6 rounded-md border border-white/20 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:border-red-500 hover:text-red-400"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="rounded-xl border border-white/10 bg-neutral-950/60 p-6 sm:p-8"
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="mb-1.5 block text-xs font-medium text-neutral-300">
                      Full Name
                    </label>
                    <input
                      id="name"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Alex Rider"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="mb-1.5 block text-xs font-medium text-neutral-300">
                      Email
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@example.com"
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="mt-4">
                  <label htmlFor="bike" className="mb-1.5 block text-xs font-medium text-neutral-300">
                    Bike of Interest
                  </label>
                  <select
                    id="bike"
                    value={form.bike}
                    onChange={(e) => setForm({ ...form, bike: e.target.value })}
                    className={inputClass}
                  >
                    <option value="">Select a bike (optional)</option>
                    <option value="venom-rr">ANSH Venom RR</option>
                    <option value="shadow-x">ANSH Shadow X</option>
                    <option value="thunderbolt">ANSH Thunderbolt 1000</option>
                    <option value="rebel">ANSH Rebel Cruiser</option>
                    <option value="nomad">ANSH Nomad Adventure</option>
                    <option value="other">Other / Not sure yet</option>
                  </select>
                </div>

                <div className="mt-4">
                  <label htmlFor="message" className="mb-1.5 block text-xs font-medium text-neutral-300">
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Tell us which bike you'd like to test ride and when..."
                    className={`${inputClass} resize-none`}
                  />
                </div>

                <button
                  type="submit"
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-md bg-red-600 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-red-500 hover:shadow-lg hover:shadow-red-600/30"
                >
                  <Send className="h-4 w-4" />
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
