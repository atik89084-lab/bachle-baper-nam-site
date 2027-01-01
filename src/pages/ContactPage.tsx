import React, { useState } from 'react';
import { AlertCircle, ArrowLeft, Mail, MessageCircle, Send, User } from 'lucide-react';
import { Language, PageRoute, SITE_CONFIG } from '../config/siteConfig';
import { TranslationContent } from '../data/translations';

interface ContactPageProps {
  lang: Language;
  t: TranslationContent;
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ lang, t, onNavigate }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [integrationNoticeOpen, setIntegrationNoticeOpen] = useState(false);

  const isValidEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!name.trim() || !isValidEmail(email.trim()) || !subject.trim() || !message.trim()) {
      setErrorMsg(t.contactPage.validationError);
      setIntegrationNoticeOpen(false);
      return;
    }

    setIntegrationNoticeOpen(true);
  };

  const composedText = encodeURIComponent(
    `Name: ${name.trim()}\nEmail: ${email.trim()}\nSubject: ${subject.trim()}\n\n${message.trim()}`
  );
  const mailtoHref = `mailto:${SITE_CONFIG.contact.emailPlaceholder}?subject=${encodeURIComponent(
    subject.trim() || 'Bachle Baper Nam — Inquiry'
  )}&body=${composedText}`;
  const whatsappHref = `${SITE_CONFIG.contact.whatsappLink}?text=${composedText}`;

  return (
    <div className="py-16 sm:py-24 bg-white dark:bg-[#0B0B0B] transition-colors duration-200">
      <div className="max-w-[1100px] mx-auto px-4 sm:px-6 space-y-12">
        <div className="space-y-4 border-b border-neutral-200 dark:border-white/[0.08] pb-8">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="inline-flex items-center gap-2 text-xs font-medium text-neutral-600 hover:text-neutral-950 dark:text-[#A3A3A3] dark:hover:text-white transition-colors cursor-pointer mb-2"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            {t.aboutPage.backHome}
          </button>

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-red-50 dark:bg-[#E53935]/12 border border-red-200/80 dark:border-[#E53935]/25 text-xs font-semibold tracking-wide text-red-700 dark:text-[#FF7875]">
            <span className="w-1.5 h-1.5 rounded-xs bg-[#E53935]" aria-hidden="true" />
            <span>{t.contactPage.kicker}</span>
          </div>
          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-neutral-950 dark:text-white">
            {t.contactPage.heading}
          </h1>
          <p className="text-base text-neutral-600 dark:text-[#A3A3A3] max-w-2xl leading-relaxed">
            {t.contactPage.subheading}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl bg-neutral-50 dark:bg-[#141414] border border-neutral-200 dark:border-white/[0.1] p-6 space-y-5">
              <div className="flex items-center gap-3 pb-4 border-b border-neutral-200 dark:border-white/[0.08]">
                <div className="w-10 h-10 rounded-lg bg-white dark:bg-[#1A1A1A] border border-neutral-200 dark:border-white/[0.08] flex items-center justify-center text-[#E53935]">
                  <User className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs text-neutral-500 dark:text-[#8E8E8E]">
                    {t.contactPage.developerLabel}
                  </p>
                  <p className="font-display font-semibold text-base text-neutral-950 dark:text-white">
                    {lang === 'bn' ? SITE_CONFIG.developer.bnName : SITE_CONFIG.developer.enName}
                  </p>
                </div>
              </div>

              <h2 className="text-sm font-semibold text-neutral-950 dark:text-white">
                {t.contactPage.directChannelsTitle}
              </h2>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#E53935] mt-1 shrink-0" aria-hidden="true" />
                  <div className="min-w-0 space-y-0.5">
                    <p className="text-xs text-neutral-500 dark:text-[#8E8E8E]">
                      {t.contactPage.emailLabel}
                    </p>
                    <a
                      href={`mailto:${SITE_CONFIG.contact.emailPlaceholder}`}
                      className="text-sm font-medium text-neutral-950 dark:text-white hover:text-[#E53935] dark:hover:text-[#E53935] transition-colors break-all"
                    >
                      {SITE_CONFIG.contact.emailPlaceholder}
                    </a>
                    {!SITE_CONFIG.contact.isEmailConfigured && (
                      <p className="text-xs text-neutral-500 dark:text-[#737373]">
                        {t.contactPage.emailNotConfigured}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MessageCircle className="w-4 h-4 text-[#E53935] mt-1 shrink-0" aria-hidden="true" />
                  <div className="space-y-0.5">
                    <p className="text-xs text-neutral-500 dark:text-[#8E8E8E]">
                      {t.contactPage.whatsappLabel}
                    </p>
                    <a
                      href={SITE_CONFIG.contact.whatsappLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-medium text-neutral-950 dark:text-white hover:text-[#E53935] dark:hover:text-[#E53935] transition-colors tabular-nums"
                    >
                      {SITE_CONFIG.contact.whatsappNumber}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Send className="w-4 h-4 text-[#E53935] mt-1 shrink-0" aria-hidden="true" />
                  <div className="space-y-0.5">
                    <p className="text-xs text-neutral-500 dark:text-[#8E8E8E]">
                      {t.contactPage.telegramLabel}
                    </p>
                    <a
                      href={SITE_CONFIG.contact.telegramLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-medium text-neutral-950 dark:text-white hover:text-[#E53935] dark:hover:text-[#E53935] transition-colors"
                    >
                      {SITE_CONFIG.contact.telegramHandle}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl bg-neutral-50 dark:bg-[#141414] border border-neutral-200 dark:border-white/[0.1] p-6 sm:p-8 space-y-5"
            >
              <h2 className="font-display text-xl font-semibold text-neutral-950 dark:text-white">
                {t.contactPage.formTitle}
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-neutral-700 dark:text-[#D4D4D4]"
                  >
                    {t.contactPage.formFields.nameLabel}
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t.contactPage.formFields.namePlaceholder}
                    className="w-full px-4 py-3 rounded-xl bg-white dark:bg-[#0B0B0B] border border-neutral-300 dark:border-white/[0.12] focus:border-[#E53935] focus:outline-none text-sm text-neutral-950 dark:text-white placeholder:text-neutral-400 dark:placeholder:text-[#6B6B6B]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-neutral-700 dark:text-[#D4D4D4]"
                  >
                    {t.contactPage.formFields.emailLabel}
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t.contactPage.formFields.emailPlaceholder}
                    className="w-full px-4 py-3 rounded-xl bg-white dark:bg-[#0B0B0B] border border-neutral-300 dark:border-white/[0.12] focus:border-[#E53935] focus:outline-none text-sm text-neutral-950 dark:text-white placeholder:text-neutral-400 dark:placeholder:text-[#6B6B6B]"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-medium text-neutral-700 dark:text-[#D4D4D4]"
                >
                  {t.contactPage.formFields.subjectLabel}
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder={t.contactPage.formFields.subjectPlaceholder}
                  className="w-full px-4 py-3 rounded-xl bg-white dark:bg-[#0B0B0B] border border-neutral-300 dark:border-white/[0.12] focus:border-[#E53935] focus:outline-none text-sm text-neutral-950 dark:text-white placeholder:text-neutral-400 dark:placeholder:text-[#6B6B6B]"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-neutral-700 dark:text-[#D4D4D4]"
                >
                  {t.contactPage.formFields.messageLabel}
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={t.contactPage.formFields.messagePlaceholder}
                  className="w-full px-4 py-3 rounded-xl bg-white dark:bg-[#0B0B0B] border border-neutral-300 dark:border-white/[0.12] focus:border-[#E53935] focus:outline-none text-sm text-neutral-950 dark:text-white placeholder:text-neutral-400 dark:placeholder:text-[#6B6B6B] resize-y"
                />
              </div>

              {errorMsg && (
                <div
                  role="alert"
                  className="rounded-xl bg-[#E53935]/10 border border-[#E53935]/40 p-4 flex items-start gap-3 text-sm text-red-700 dark:text-[#FCA5A5]"
                >
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                  <p>{errorMsg}</p>
                </div>
              )}

              {integrationNoticeOpen && (
                <div
                  role="status"
                  className="rounded-xl bg-white dark:bg-[#1B1B1B] border border-neutral-200 dark:border-white/[0.14] p-5 space-y-4"
                >
                  <div className="flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-[#E53935] shrink-0 mt-0.5" aria-hidden="true" />
                    <div className="space-y-1">
                      <h3 className="text-sm font-semibold text-neutral-950 dark:text-white">
                        {t.contactPage.integrationRequiredTitle}
                      </h3>
                      <p className="text-xs sm:text-sm text-neutral-600 dark:text-[#B3B3B3] leading-relaxed">
                        {t.contactPage.integrationRequiredBody}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2.5 pt-1">
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#E53935] hover:bg-[#D32F2F] text-white text-xs font-semibold transition-colors"
                    >
                      <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                      {t.contactPage.openMailClientBtn}
                    </a>
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-neutral-100 hover:bg-neutral-200 dark:bg-[#0B0B0B] border border-neutral-300 dark:border-white/15 dark:hover:border-white/35 text-neutral-900 dark:text-white text-xs font-medium transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                      {t.contactPage.sendViaWhatsappBtn}
                    </a>
                    <a
                      href={SITE_CONFIG.contact.telegramLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-neutral-100 hover:bg-neutral-200 dark:bg-[#0B0B0B] border border-neutral-300 dark:border-white/15 dark:hover:border-white/35 text-neutral-900 dark:text-white text-xs font-medium transition-colors"
                    >
                      <Send className="w-3.5 h-3.5" aria-hidden="true" />
                      {t.contactPage.sendViaTelegramBtn}
                    </a>
                  </div>
                </div>
              )}

              <button
                type="submit"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#E53935] hover:bg-[#D32F2F] text-white font-semibold text-sm transition-colors cursor-pointer min-h-[48px]"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                {t.contactPage.formFields.submitButton}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
