// src/components/ContactSection.tsx
import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';

const emailAddress = 'mujtaba@variantage.com';
const emailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(emailAddress)}`;

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type FormState = 'idle' | 'loading' | 'success' | 'error';

const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const EmailIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-4 h-4" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
  </svg>
);

const PhoneIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-4 h-4" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25z" />
  </svg>
);

const GlobeIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-4 h-4" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582m15.686 0A11.953 11.953 0 0 1 12 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0 1 21 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0 1 12 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 0 1 3 12c0-1.605.42-3.113 1.157-4.418" />
  </svg>
);

const LocationIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-4 h-4" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
  </svg>
);

const contactLinks = [
  {
    icon: LocationIcon,
    label: 'Location',
    href: null,
    display: 'Whitby, Ontario, Canada',
  },
  {
    icon: PhoneIcon,
    label: 'Phone',
    href: 'tel:+16478073484',
    display: '+1 647 807 3484',
  },
  {
    icon: EmailIcon,
    label: 'Email',
    href: `mailto:${emailAddress}`,
    display: emailAddress,
  },
  {
    icon: GlobeIcon,
    label: 'Website',
    href: 'https://www.mujtabazia.com',
    display: 'mujtabazia.com',
  },
  {
    icon: LinkedInIcon,
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/mujtabazia/',
    display: 'linkedin.com/in/mujtabazia',
  },
];

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [formState, setFormState] = useState<FormState>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const submitRef = useRef(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (submitRef.current || formState === 'loading') return;

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setErrorMsg('Please fill in all required fields.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    setErrorMsg('');
    setFormState('loading');
    submitRef.current = true;

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${emailAddress}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          _subject: formData.subject || `Portfolio inquiry from ${formData.name}`,
          message: formData.message,
          _template: 'table',
          _captcha: 'false',
        }),
      });

      const data = await response.json();

      if (response.ok || data.success === 'true' || data.success === true) {
        setFormState('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        throw new Error(data.message || 'Submission failed');
      }
    } catch {
      window.location.href = `mailto:${emailAddress}?subject=${encodeURIComponent(
        formData.subject || `Portfolio inquiry from ${formData.name}`
      )}&body=${encodeURIComponent(
        `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
      )}`;
      setFormState('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
      submitRef.current = false;
    }
  };

  const resetForm = () => {
    setFormState('idle');
    setErrorMsg('');
    submitRef.current = false;
  };

  const handleEmailClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    window.open(emailComposeUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <footer
      id="contact"
      className="relative w-full bg-black text-[#C8D8E8] font-sans selection:bg-[#4A9EFF] selection:text-black pt-16 pb-16 px-6 sm:px-12 lg:px-20 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto w-full relative z-10">

        {/* Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">

          {/* Left Column (5 Cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              {/* Eyebrow Header */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="flex items-center space-x-4 mb-5"
              >
                <span
                  className="text-[11px] font-medium tracking-[0.35em] uppercase text-[#4A9EFF]"
                  style={{ fontFamily: "'Verdana', Geneva, sans-serif" }}
                >
                  07 / CONTACT
                </span>
                <div className="w-16 h-[1px] bg-gradient-to-r from-[#4A9EFF]/80 via-[#2A5C8A]/40 to-transparent" />
              </motion.div>

              {/* Headline */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="mb-6"
              >
                <h2
                  className="text-5xl sm:text-6xl md:text-7xl tracking-tight uppercase leading-[0.85] select-none"
                  style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                >
                  <span className="block text-transparent bg-clip-text bg-gradient-to-b from-[#FFFFFF] via-[#C8D8E8] to-[#6A9EC0] drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)]">
                    START A
                  </span>
                  <span className="block text-transparent bg-clip-text bg-gradient-to-b from-[#A8D4FF] via-[#4A9EFF] to-[#1A5090] drop-shadow-[0_8px_25px_rgba(74,158,255,0.35)]">
                    PROJECT.
                  </span>
                </h2>
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.1 }}
                className="text-xs sm:text-[13px] font-light text-[#6A8EA8] leading-relaxed max-w-md mb-8"
                style={{ fontFamily: "'Verdana', Geneva, sans-serif" }}
              >
                Have a brand to build, an interface to design, or a project to start? Send a message below, or connect directly on LinkedIn.
              </motion.p>

              {/* Contact Links */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="space-y-3"
              >
                {contactLinks.map((link) => {
                  const isEmail = link.label === 'Email';
                  const isLocation = link.href === null;

                  const inner = (
                    <>
                      <div className="w-8 h-8 border border-[#2A5C8A]/40 group-hover:border-[#4A9EFF] flex items-center justify-center text-[#2A5C8A] group-hover:text-[#4A9EFF] transition-all duration-300 shrink-0">
                        <link.icon />
                      </div>
                      <span
                        className="text-[11px] font-light text-[#6A8EA8] group-hover:text-[#C8D8E8] transition-colors tracking-wide"
                        style={{ fontFamily: "'Verdana', Geneva, sans-serif" }}
                      >
                        {link.display}
                      </span>
                    </>
                  );

                  if (isLocation) {
                    return (
                      <div key={link.label} className="flex items-center space-x-3 group">
                        {inner}
                      </div>
                    );
                  }

                  return (
                    <a
                      key={link.label}
                      href={link.href!}
                      onClick={isEmail ? handleEmailClick : undefined}
                      target={link.href?.startsWith('http') ? '_blank' : undefined}
                      rel={link.href?.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="flex items-center space-x-3 group transition-all duration-300"
                      aria-label={`${link.label}: ${link.display}`}
                    >
                      {inner}
                    </a>
                  );
                })}
              </motion.div>
            </div>
          </div>

          {/* Right Column: Contact Form (7 Cols) */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 relative w-full rounded-sm border border-[#2A5C8A]/40 bg-[#060E1A] p-8 sm:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.9)] overflow-hidden"
          >
            {/* Top Steel Edge */}
            <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#4A9EFF]/60 to-transparent" />

            {/* Corner Crosshairs */}
            <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-[#4A9EFF]/60" />
            <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-[#4A9EFF]/60" />
            <div className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-[#4A9EFF]/60" />
            <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-[#4A9EFF]/60" />

            {/* SUCCESS STATE */}
            {formState === 'success' && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-16 text-center space-y-4"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full border border-[#4A9EFF] text-[#4A9EFF] text-lg">
                  ✓
                </div>
                <h3
                  className="text-3xl text-white font-normal uppercase"
                  style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                >
                  MESSAGE DELIVERED
                </h3>
                <p
                  className="text-xs text-[#6A8EA8] font-light"
                  style={{ fontFamily: "'Verdana', Geneva, sans-serif" }}
                >
                  Mujtaba will be in touch at the earliest opportunity.
                </p>
                <button
                  onClick={resetForm}
                  className="mt-4 text-[10px] font-medium tracking-[0.2em] uppercase text-[#2A5C8A] hover:text-[#4A9EFF] transition-colors"
                  style={{ fontFamily: "'Verdana', Geneva, sans-serif" }}
                >
                  SEND ANOTHER →
                </button>
              </motion.div>
            )}

            {/* FORM STATE */}
            {formState !== 'success' && (
              <form onSubmit={handleSubmit} className="space-y-6" noValidate>

                {/* Row 1: Name + Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-[9.5px] font-mono tracking-[0.2em] uppercase text-[#2A5C8A] mb-2"
                    >
                      // YOUR NAME *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your full name"
                      className="w-full bg-[#080F1E] border border-[#2A5C8A]/30 focus:border-[#4A9EFF] text-xs text-white placeholder-[#2A5C8A]/50 px-4 py-3 outline-none rounded-sm transition-colors"
                      style={{ fontFamily: "'Verdana', Geneva, sans-serif" }}
                      disabled={formState === 'loading'}
                      aria-required="true"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-[9.5px] font-mono tracking-[0.2em] uppercase text-[#2A5C8A] mb-2"
                    >
                      // YOUR EMAIL *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="your@email.com"
                      className="w-full bg-[#080F1E] border border-[#2A5C8A]/30 focus:border-[#4A9EFF] text-xs text-white placeholder-[#2A5C8A]/50 px-4 py-3 outline-none rounded-sm transition-colors"
                      style={{ fontFamily: "'Verdana', Geneva, sans-serif" }}
                      disabled={formState === 'loading'}
                      aria-required="true"
                    />
                  </div>
                </div>

                {/* Row 2: Subject */}
                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-[9.5px] font-mono tracking-[0.2em] uppercase text-[#2A5C8A] mb-2"
                  >
                    // SUBJECT
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Project type or inquiry subject"
                    className="w-full bg-[#080F1E] border border-[#2A5C8A]/30 focus:border-[#4A9EFF] text-xs text-white placeholder-[#2A5C8A]/50 px-4 py-3 outline-none rounded-sm transition-colors"
                    style={{ fontFamily: "'Verdana', Geneva, sans-serif" }}
                    disabled={formState === 'loading'}
                  />
                </div>

                {/* Row 3: Message */}
                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-[9.5px] font-mono tracking-[0.2em] uppercase text-[#2A5C8A] mb-2"
                  >
                    // MESSAGE *
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell me about your project, brand, or design challenge..."
                    className="w-full bg-[#080F1E] border border-[#2A5C8A]/30 focus:border-[#4A9EFF] text-xs text-white placeholder-[#2A5C8A]/50 p-4 outline-none rounded-sm transition-colors resize-none"
                    style={{ fontFamily: "'Verdana', Geneva, sans-serif" }}
                    disabled={formState === 'loading'}
                    aria-required="true"
                  />
                </div>

                {/* Error Message */}
                {errorMsg && (
                  <motion.p
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-[11px] font-light text-red-400/80"
                    style={{ fontFamily: "'Verdana', Geneva, sans-serif" }}
                    role="alert"
                  >
                    {errorMsg}
                  </motion.p>
                )}

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={formState === 'loading'}
                  className="w-full py-3.5 border border-[#2A5C8A]/50 bg-[#060E1A] hover:border-[#4A9EFF] hover:bg-[#080F1E] text-[#C8D8E8] hover:text-[#E8F4FF] text-xs font-medium tracking-[0.25em] uppercase transition-all duration-300 shadow-[0_4px_20px_rgba(0,0,0,0.5)] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                  style={{ fontFamily: "'Verdana', Geneva, sans-serif" }}
                  aria-busy={formState === 'loading'}
                >
                  {formState === 'loading' ? (
                    <>
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                        className="w-3 h-3 border border-[#4A9EFF]/40 border-t-[#4A9EFF] rounded-full"
                      />
                      <span>SENDING...</span>
                    </>
                  ) : (
                    <span>SEND MESSAGE ↗</span>
                  )}
                </button>

              </form>
            )}
          </motion.div>

        </div>

        {/* Footer Line */}
        <div className="pt-16 mt-16 border-t border-[#2A5C8A]/15 flex flex-col sm:flex-row items-center justify-between text-center sm:text-left gap-4">
          <div className="flex items-center space-x-4">
            <a
              href="https://www.linkedin.com/in/mujtabazia/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#2A5C8A] hover:text-[#4A9EFF] transition-colors"
              aria-label="LinkedIn"
            >
              <LinkedInIcon />
            </a>
            <a
              href={`mailto:${emailAddress}`}
              onClick={handleEmailClick}
              className="text-[#2A5C8A] hover:text-[#4A9EFF] transition-colors"
              aria-label={`Email ${emailAddress}`}
            >
              <EmailIcon />
            </a>
            <a
              href="https://www.mujtabazia.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#2A5C8A] hover:text-[#4A9EFF] transition-colors"
              aria-label="Website"
            >
              <GlobeIcon />
            </a>
          </div>
          <span className="text-[10px] font-mono text-[#2A5C8A]">
            © {new Date().getFullYear()} Mujtaba Zia · UI/UX &amp; Brand Designer
          </span>
        </div>

      </div>
    </footer>
  );
};

export default ContactSection;