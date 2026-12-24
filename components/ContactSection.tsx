import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Instagram, Mail, MapPin, MessageCircle, Phone, Send, CheckCircle2 } from 'lucide-react';
import { BUSINESS_INFO, SERVICES } from '../data/media';
import { MagneticButton } from './MagneticButton';
import { useReducedMotionPref } from '../hooks/useReducedMotionPref';

gsap.registerPlugin(ScrollTrigger);

interface ContactSectionProps {
  selectedEventType: string;
  onEventTypeChange: (val: string) => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  selectedEventType,
  onEventTypeChange,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotionPref();
  const mapUrl =
    'https://maps.google.com/maps?sca_esv=5df70a09f2286b21&mstk=AUtExfCDuJESJni6HGqvhVjZ6SvDRON-EB48kkmj6YnZdUgNzSv1rTLKaauI_PE5YAwV0PZgpyyTd5NaqhKXl1OLEk2xnrBFS4_Og12jqnDZ-_p8kfN5vHE8OVJkgdIBqXqu6jiti3VnpgkxH5E7WFWJLXWYgjH6qRA&pvq=Cg0vZy8xMWtwdHF6eGRiSiFoYXJpc2ggcGhvdG9ncmFwaHkgdGhpcnVra2FkYWl5dXKAAQE&fvr=1&vet=10CAAQoqAOahcKEwjAwoijlNOYAxUAAAAAHQAAAAAQCg..i&cs=1&um=1&ie=UTF-8&fb=1&gl=in&sa=X&ftid=0x3a55194307fefd69:0xc289d8ec86f5d249';
  const mapEmbedUrl = 'https://www.google.com/maps?q=Harish+Photography+Thirukkadaiyur&output=embed';

  const [fullName, setFullName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [message, setMessage] = useState('');
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.contact-reveal',
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 76%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.contact-accent-line',
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1,
          ease: 'power3.out',
          transformOrigin: 'left center',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const buildWhatsappUrl = (customText: string) =>
    `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(customText)}`;

  const quickWhatsappUrl = buildWhatsappUrl(BUSINESS_INFO.defaultWhatsappMessage);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const trimmedName = fullName.trim();
    const trimmedPhone = phoneNumber.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedPhone) {
      setErrorMsg('Please enter your Full Name and Phone Number before sending on WhatsApp.');
      return;
    }

    if (!/^\d{10}$/.test(trimmedPhone)) {
      setErrorMsg('Please enter a valid 10-digit mobile number.');
      return;
    }

    const lines = [
      BUSINESS_INFO.defaultWhatsappMessage,
      '',
      `Name: ${trimmedName}`,
      `Phone: ${trimmedPhone}`,
      `Event Type: ${selectedEventType || 'Wedding Photography'}`,
    ];

    if (eventDate) {
      lines.push(`Event Date: ${eventDate}`);
    }
    if (trimmedMessage) {
      lines.push(`Message: ${trimmedMessage}`);
    }

    const url = buildWhatsappUrl(lines.join('\n'));
    setSubmittedUrl(url);
    try {
      const storageKey = 'harish-photo-studios-enquiries';
      const existing = JSON.parse(localStorage.getItem(storageKey) || '[]') as unknown[];
      const enquiries = Array.isArray(existing) ? existing : [];
      enquiries.unshift({
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        fullName: trimmedName,
        phoneNumber: trimmedPhone,
        eventType: selectedEventType || 'Wedding Photography',
        eventDate,
        message: trimmedMessage,
        createdAt: new Date().toISOString(),
      });
      localStorage.setItem(storageKey, JSON.stringify(enquiries));
    } catch {
      // The WhatsApp workflow remains available if browser storage is disabled.
    }
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative py-24 sm:py-32 bg-[#F3E8D9] border-t border-[#68182B]/15 overflow-hidden"
    >
      {/* Subtle Ambient Mocha Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 left-1/4 w-[36rem] h-[36rem] rounded-full bg-[#F3E8D9]/25 blur-3xl"
      />

      <div className="max-w-7xl mx-auto px-6 sm:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Column: Studio Info & Direct Actions */}
        <div className="lg:col-span-5 flex flex-col">
          <div className="contact-reveal inline-flex items-center gap-3 mb-3">
            <span className="h-[1px] w-8 bg-[#68182B]" />
            <span className="text-[11px] tracking-[0.35em] uppercase text-[#68182B] font-semibold">
              Contact &amp; Booking
            </span>
          </div>

          <h2 className="contact-reveal font-sans text-4xl sm:text-5xl md:text-6xl font-medium leading-[1.06] tracking-[0.04em] text-[#171310] mb-5">
            LET&apos;S CREATE{' '}
            <span className="text-[#68182B]">SOMETHING BEAUTIFUL.</span>
          </h2>

          <div
            aria-hidden="true"
            className="contact-accent-line w-24 h-[1.5px] bg-gradient-to-r from-[#68182B] to-[#68182B] mb-7"
          />

          <p className="contact-reveal text-sm sm:text-base text-[#171310] leading-relaxed mb-8">
            Reach out directly by phone, email, WhatsApp, or Instagram, or compose your enquiry below
            to start a WhatsApp conversation with your celebration details.
          </p>

          {/* Business Details Card */}
          <div className="contact-reveal p-6 sm:p-7 rounded-sm bg-[#F3E8D9]/25 border border-[#68182B]/25 space-y-5 mb-7">
            <div>
              <p className="font-[var(--font-engraved)] text-lg tracking-[0.2em] text-[#68182B]">
                {BUSINESS_INFO.name}
              </p>
              <p className="inline-flex items-center gap-2 text-xs tracking-[0.25em] uppercase text-[#171310] mt-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#68182B]" />
                {BUSINESS_INFO.city}, Tamil Nadu, India
              </p>
            </div>

            <div className="h-[1px] bg-[#68182B]/15" />

            <div className="space-y-3 text-sm">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="flex items-center gap-3 text-[#171310] hover:text-[#68182B] transition-colors"
              >
                <span className="w-9 h-9 rounded-full border border-[#68182B]/30 bg-[#F3E8D9] flex items-center justify-center text-[#68182B]">
                  <Phone className="w-4 h-4" />
                </span>
                <div>
                  <span className="block text-[10px] tracking-[0.25em] uppercase text-[#171310]/75">
                    Phone
                  </span>
                  <span className="font-medium tracking-wider">{BUSINESS_INFO.phoneDisplay}</span>
                </div>
              </a>

              <a
                href={BUSINESS_INFO.emailHref}
                className="flex items-center gap-3 text-[#171310] transition-colors hover:text-[#68182B]"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#68182B]/30 bg-[#F3E8D9] text-[#68182B]">
                  <Mail className="h-4 w-4" />
                </span>
                <div>
                  <span className="block text-[10px] uppercase tracking-[0.25em] text-[#171310]/75">
                    Email
                  </span>
                  <span className="font-medium tracking-wide">{BUSINESS_INFO.email}</span>
                </div>
              </a>

              <a
                href={BUSINESS_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-[#171310] hover:text-[#68182B] transition-colors"
              >
                <span className="w-9 h-9 rounded-full border border-[#68182B]/30 bg-[#F3E8D9] flex items-center justify-center text-[#68182B]">
                  <Instagram className="w-4 h-4" />
                </span>
                <div>
                  <span className="block text-[10px] tracking-[0.25em] uppercase text-[#171310]/75">
                    Instagram
                  </span>
                  <span className="font-medium tracking-wider">{BUSINESS_INFO.instagramHandle}</span>
                </div>
              </a>
            </div>
          </div>

          {/* Direct Action Buttons */}
          <div className="contact-reveal flex flex-wrap gap-3">
            <MagneticButton
              href={BUSINESS_INFO.phoneHref}
              className="flex-1 min-w-[140px] px-5 py-3.5 bg-[#F3E8D9]/70 hover:bg-[#F3E8D9] text-[#171310] text-[11px] tracking-[0.24em] uppercase font-semibold rounded-sm border border-[#68182B]/35 gap-2"
            >
              <Phone className="w-3.5 h-3.5 text-[#68182B]" />
              <span>Call Now</span>
            </MagneticButton>

            <MagneticButton
              href={quickWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 min-w-[160px] px-5 py-3.5 bg-[#68182B] hover:bg-[#7D2037] text-[#FFFFFF] text-[11px] tracking-[0.24em] uppercase font-semibold rounded-sm border border-[#68182B]/40 gap-2 shadow-[0_8px_24px_rgba(104,24,43,0.3)]"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>WhatsApp</span>
            </MagneticButton>

            <MagneticButton
              href={BUSINESS_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-5 py-3.5 bg-[#F3E8D9] hover:bg-[#F3E8D9]/50 text-[#68182B] text-[11px] tracking-[0.24em] uppercase font-semibold rounded-sm border border-[#68182B]/35 gap-2"
            >
              <Instagram className="w-3.5 h-3.5" />
              <span>{BUSINESS_INFO.instagramHandle}</span>
            </MagneticButton>
          </div>
        </div>

        {/* Right Column: Enquiry Form -> Generates WhatsApp Conversation */}
        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="contact-reveal p-7 sm:p-10 rounded-sm bg-gradient-to-br from-[#F3E8D9]/30 via-[#F3E8D9] to-[#F3E8D9] border border-[#68182B]/25 shadow-[0_24px_64px_rgba(0,0,0,0.55)] space-y-6 text-[#171310]"
          >
            <div className="flex items-center justify-between border-b border-[#68182B]/15 pb-4">
              <div>
                <h3 className="font-[var(--font-display)] text-2xl sm:text-3xl text-[#171310]">
                  Session Enquiry
                </h3>
                <p className="text-xs text-[#171310]/80 mt-1">
                  Submitting opens WhatsApp with your message pre-filled for Harish Photo Studios.
                </p>
              </div>
            </div>

            {errorMsg && (
              <div
                role="alert"
                className="p-3.5 rounded-sm bg-[#68182B]/20 border border-[#68182B] text-sm text-[#FFFFFF]"
              >
                {errorMsg}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="fullName"
                  className="block text-[11px] tracking-[0.24em] uppercase text-[#171310] mb-2"
                >
                  Full Name *
                </label>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Your full name"
                  className="w-full px-4 py-3.5 rounded-sm bg-[#F3E8D9]/90 border border-[#68182B]/25 focus:border-[#68182B] focus:ring-1 focus:ring-[#68182B] text-[#171310] placeholder-[#171310]/40 text-sm outline-none transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="phoneNumber"
                  className="block text-[11px] tracking-[0.24em] uppercase text-[#171310] mb-2"
                >
                  Phone Number *
                </label>
                <input
                  id="phoneNumber"
                  name="phoneNumber"
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel-national"
                  maxLength={10}
                  pattern="[0-9]{10}"
                  required
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, '').slice(0, 10))}
                  placeholder="Your mobile number"
                  className="w-full px-4 py-3.5 rounded-sm bg-[#F3E8D9]/90 border border-[#68182B]/25 focus:border-[#68182B] focus:ring-1 focus:ring-[#68182B] text-[#171310] placeholder-[#171310]/40 text-sm outline-none transition-colors"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="eventType"
                  className="block text-[11px] tracking-[0.24em] uppercase text-[#171310] mb-2"
                >
                  Event Type
                </label>
                <select
                  id="eventType"
                  name="eventType"
                  value={selectedEventType}
                  onChange={(e) => onEventTypeChange(e.target.value)}
                  className="w-full px-4 py-3.5 rounded-sm bg-[#F3E8D9]/90 border border-[#68182B]/25 focus:border-[#68182B] focus:ring-1 focus:ring-[#68182B] text-[#171310] text-sm outline-none transition-colors cursor-pointer"
                >
                  {SERVICES.map((s) => (
                    <option key={s.id} value={s.title} className="bg-[#F3E8D9] text-[#171310]">
                      {s.title}
                    </option>
                  ))}
                  <option value="Baby Shower Photography" className="bg-[#F3E8D9] text-[#171310]">
                    Baby Shower Photography
                  </option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="eventDate"
                  className="block text-[11px] tracking-[0.24em] uppercase text-[#171310] mb-2"
                >
                  Event Date
                </label>
                <input
                  id="eventDate"
                  name="eventDate"
                  type="date"
                  value={eventDate}
                  onChange={(e) => setEventDate(e.target.value)}
                  className="w-full px-4 py-3.5 rounded-sm bg-[#F3E8D9]/90 border border-[#68182B]/25 focus:border-[#68182B] focus:ring-1 focus:ring-[#68182B] text-[#171310] text-sm outline-none transition-colors"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="message"
                className="block text-[11px] tracking-[0.24em] uppercase text-[#171310] mb-2"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share your venue, ceremony timings, or photography requirements..."
                className="w-full px-4 py-3.5 rounded-sm bg-[#F3E8D9]/90 border border-[#68182B]/25 focus:border-[#68182B] focus:ring-1 focus:ring-[#68182B] text-[#171310] placeholder-[#171310]/40 text-sm outline-none transition-colors resize-none"
              />
            </div>

            <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <MagneticButton
                type="submit"
                className="w-full sm:w-auto px-8 py-4 bg-[#68182B] hover:bg-[#7D2037] text-[#FFFFFF] text-xs tracking-[0.28em] uppercase font-semibold rounded-sm border border-[#68182B]/40 shadow-[0_10px_28px_rgba(104,24,43,0.35)] gap-2.5"
              >
                <Send className="w-4 h-4" />
                <span>Send via WhatsApp</span>
              </MagneticButton>

              <span className="text-[11px] text-[#171310]/75">
                Direct WhatsApp enquiry &bull; +91 {BUSINESS_INFO.phoneDisplay}
              </span>
            </div>

            {submittedUrl && (
              <div className="p-4 rounded-sm bg-[#F3E8D9]/35 border border-[#68182B]/35 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-start gap-2.5 text-xs sm:text-sm text-[#171310]">
                  <CheckCircle2 className="w-4 h-4 text-[#68182B] shrink-0 mt-0.5" />
                  <span>
                    WhatsApp message prepared. If a new tab did not open automatically, use the
                    direct link.
                  </span>
                </div>
                <a
                  href={submittedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 text-xs tracking-[0.22em] uppercase text-[#68182B] underline underline-offset-4 hover:text-[#171310]"
                >
                  Open WhatsApp
                </a>
              </div>
            )}
          </form>
          <div className="contact-reveal mt-6 overflow-hidden rounded-sm border border-[#68182B]/25 bg-[#F3E8D9]/20 shadow-[0_16px_40px_rgba(0,0,0,0.35)]">
            <div className="flex items-center justify-between gap-4 border-b border-[#68182B]/15 px-5 py-4">
              <div>
                <p className="text-[10px] tracking-[0.25em] uppercase text-[#68182B]">Our Location</p>
                <p className="mt-1 text-sm text-[#171310]">Harish Photography, Thirukkadaiyur</p>
              </div>
              <a
                href={mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 text-[10px] tracking-[0.18em] uppercase text-[#68182B] underline underline-offset-4 hover:text-[#171310]"
              >
                Open Map
              </a>
            </div>
            <iframe
              title="Harish Photography location map"
              src={mapEmbedUrl}
              width="100%"
              height="280"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block border-0"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
