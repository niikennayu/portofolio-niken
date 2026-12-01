import { useState } from 'react';
import { Mail, Send, CheckCircle, ArrowUpRight } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';

const WEB3FORMS_ACCESS_KEY = '6c1d8bb9-cdbf-4230-ac49-00b6fbecc73e';

const DIRECT_CHANNELS = [
  {
    id: 'email',
    label: 'Email Address',
    displayValue: 'salsabilanikennn@gmail.com',
    href: 'mailto:salsabilanikennn@gmail.com',
    external: false,
    Icon: Mail,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn Profile',
    displayValue: 'linkedin.com/in/salsabilaniken',
    fullTitle: 'https://www.linkedin.com/in/salsabilaniken/',
    href: 'https://www.linkedin.com/in/salsabilaniken/',
    external: true,
    Icon: LinkedinIcon,
  },
  {
    id: 'github',
    label: 'GitHub Profile',
    displayValue: 'github.com/niikennayu',
    fullTitle: 'https://github.com/niikennayu',
    href: 'https://github.com/niikennayu',
    external: true,
    Icon: GithubIcon,
  },
];

export default function ContactSection() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage('');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `New Portfolio Message from ${formData.name}`,
          from_name: formData.name,
          name: formData.name,
          email: formData.email,
          message: formData.message,
        }),
      });

      const result = await response.json();

      if (result.success) {
        setFormSubmitted(true);
        setFormData({ name: '', email: '', message: '' });
        setTimeout(() => {
          setFormSubmitted(false);
        }, 5000);
      } else {
        setErrorMessage(result.message || 'Gagal mengirim pesan. Silakan coba lagi.');
      }
    } catch {
      setErrorMessage('Terjadi kendala jaringan. Silakan coba lagi beberapa saat.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10">
      {/* Section Header */}
      <div className="flex flex-col items-center text-center mb-16">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-violet-500/30 bg-violet-950/30 text-violet-300 text-xs font-medium mb-4">
          <Mail className="w-3.5 h-3.5" />
          <span>Get In Touch</span>
        </div>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
          Let&apos;s Build Something{' '}
          <span className="bg-gradient-to-r from-violet-300 via-purple-300 to-fuchsia-400 bg-clip-text text-transparent">
            Extraordinary
          </span>
        </h2>
        <p className="text-slate-300/80 mt-4 max-w-xl text-center text-sm sm:text-base">
          Have an idea, opportunity, or simply want to connect? My inbox is always open.
        </p>
        <div className="w-20 h-1 bg-gradient-to-r from-violet-500 to-fuchsia-500 rounded-full mt-4" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch max-w-5xl mx-auto">
        {/* Left Side: Contact Information (Equal Height Card) */}
        <div className="lg:col-span-5 flex">
          <div className="w-full h-full flex flex-col justify-between p-6 sm:p-8 rounded-3xl bg-[#0b0318]/70 border border-violet-500/20 backdrop-blur-xl shadow-[0_10px_35px_rgba(0,0,0,0.4)]">
            <div>
              <h3 className="text-xl font-bold text-white mb-2">Connect Directly</h3>
              <p className="text-sm text-slate-300/80 leading-relaxed mb-6">
                Feel free to drop a message or reach out directly via email and professional networks.
              </p>

              <div className="space-y-3.5">
                {DIRECT_CHANNELS.map(({ id, label, displayValue, fullTitle, href, external, Icon }) => (
                  <a
                    key={id}
                    href={href}
                    title={fullTitle || href}
                    {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className="flex items-center justify-between gap-3.5 p-3.5 rounded-2xl bg-violet-950/30 border border-violet-500/20 hover:border-violet-400/60 hover:bg-violet-900/25 text-slate-200 hover:text-white transition-all duration-200 cursor-pointer group focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                  >
                    <div className="flex items-center gap-3.5 min-w-0 flex-1">
                      <div className="w-10 h-10 rounded-xl bg-violet-900/45 border border-violet-500/20 flex items-center justify-center text-violet-300 flex-shrink-0 group-hover:bg-violet-600/40 group-hover:border-violet-400/40 transition-colors">
                        <Icon className="w-5 h-5 text-violet-300" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-xs text-slate-400 font-medium leading-tight mb-0.5">
                          {label}
                        </p>
                        <p className="text-sm font-medium text-white truncate">
                          {displayValue}
                        </p>
                      </div>
                    </div>

                    <ArrowUpRight className="w-4 h-4 flex-shrink-0 text-slate-500 group-hover:text-violet-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </a>
                ))}
              </div>
            </div>

            {/* Balanced Bottom Availability Note */}
            <div className="mt-6 pt-5 border-t border-violet-500/15 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="w-2 h-2 rounded-full bg-emerald-400 flex-shrink-0 shadow-[0_0_8px_rgba(52,211,153,0.7)]" />
                <p className="text-xs text-slate-300/85 leading-snug">
                  Open to Full-Stack, Backend &amp; Software Engineering opportunities.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Message Form (Identical Padding, Radius, Border & Height) */}
        <div className="lg:col-span-7 flex">
          <form
            onSubmit={handleSubmit}
            className="w-full h-full flex flex-col justify-between p-6 sm:p-8 rounded-3xl bg-[#0b0318]/70 border border-violet-500/20 backdrop-blur-xl shadow-[0_10px_35px_rgba(0,0,0,0.4)] relative"
          >
            {formSubmitted ? (
              <div className="my-auto py-12 flex flex-col items-center justify-center text-center">
                <div className="w-16 h-16 rounded-full bg-violet-600/30 border border-violet-400/60 flex items-center justify-center text-violet-300 mb-4 shadow-[0_0_25px_rgba(168,85,247,0.5)]">
                  <CheckCircle className="w-8 h-8 text-violet-300" />
                </div>
                <h4 className="text-xl font-bold text-white mb-2">Message Received!</h4>
                <p className="text-sm text-slate-300 max-w-sm">
                  Thank you for reaching out, Niken will get back to you shortly.
                </p>
              </div>
            ) : (
              <div className="flex flex-col flex-1 justify-between space-y-5">
                <div className="space-y-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-violet-300 uppercase tracking-wider mb-2"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Alex Johnson"
                      className="w-full px-4 py-3 rounded-xl bg-violet-950/25 border border-violet-500/25 focus:border-violet-400/80 focus:bg-violet-950/40 text-white placeholder-slate-500 text-sm focus:outline-none transition-all shadow-inner"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold text-violet-300 uppercase tracking-wider mb-2"
                    >
                      Your Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="alex@company.com"
                      className="w-full px-4 py-3 rounded-xl bg-violet-950/25 border border-violet-500/25 focus:border-violet-400/80 focus:bg-violet-950/40 text-white placeholder-slate-500 text-sm focus:outline-none transition-all shadow-inner"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold text-violet-300 uppercase tracking-wider mb-2"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Tell me about your project or inquiry..."
                      className="w-full px-4 py-3 rounded-xl bg-violet-950/25 border border-violet-500/25 focus:border-violet-400/80 focus:bg-violet-950/40 text-white placeholder-slate-500 text-sm focus:outline-none transition-all resize-none shadow-inner"
                    />
                  </div>
                </div>

                {errorMessage && (
                  <p className="text-xs text-rose-300 bg-rose-950/40 border border-rose-500/30 rounded-xl px-3.5 py-2.5">
                    {errorMessage}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-gradient-to-r from-violet-600 via-purple-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold text-sm shadow-[0_0_25px_rgba(139,92,246,0.4)] hover:shadow-[0_0_35px_rgba(168,85,247,0.7)] transition-all duration-300 hover:scale-[1.01] active:scale-[0.99]"
                >
                  <Send className="w-4 h-4 text-violet-200" />
                  <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
                </button>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
