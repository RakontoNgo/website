'use client';

import React, { FormEvent, useEffect, useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import { useSelectedLanguagesFromStore } from '@/store/selectedLanguages.slice';

const categories = [
  { value: 'general', en: 'General enquiry', fr: 'Question générale' },
  { value: 'communication', en: 'Project communication & dissemination', fr: 'Communication et diffusion de projets' },
  { value: 'training', en: 'Tailor-made international training', fr: 'Formation internationale sur mesure' },
  { value: 'futures', en: 'Futures & imagination workshop', fr: 'Atelier sur les futurs et les imaginaires' },
  { value: 'audiovisual', en: 'Audiovisual storytelling & event documentation', fr: 'Création audiovisuelle et documentation d’événements' },
] as const;

type Category = (typeof categories)[number]['value'];

function ContactForm() {
  const { selectedLanguage } = useSelectedLanguagesFromStore();
  const fr = selectedLanguage === 'Fr';
  const form = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [category, setCategory] = useState<Category>('general');
  const [organisation, setOrganisation] = useState('');
  const [country, setCountry] = useState('');
  const [dates, setDates] = useState('');
  const [participants, setParticipants] = useState('');
  const [location, setLocation] = useState('');
  const [needs, setNeeds] = useState('');
  const [message, setMessage] = useState('');
  const [consent, setConsent] = useState(false);

  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get('service');
    if (categories.some((item) => item.value === requested)) {
      setCategory(requested as Category);
    }
  }, []);

  const fieldClass = 'mt-2 w-full border border-primary/40 bg-transparent px-4 py-3 font-josefin text-base outline-none transition-colors focus:border-primary focus-visible:ring-2 focus-visible:ring-primary/30';
  const labelClass = 'block font-josefin text-base font-medium';
  const selectedCategory = categories.find((item) => item.value === category) || categories[0];
  const sendingLabel = fr ? 'Envoi en cours…' : 'Sending…';
  const readyLabel = fr ? 'Envoyer ma demande →' : 'Send enquiry →';
  const submitLabel = status === 'sending' ? sendingLabel : readyLabel;

  const sendEmail = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!form.current || !consent || status === 'sending') return;
    setStatus('sending');
    try {
      await emailjs.sendForm(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE as string,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE as string,
        form.current,
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY as string
      );
      setStatus('success');
    } catch {
      setStatus('error');
    }
  };

  const summary = [
    `Type of enquiry: ${selectedCategory.en}`,
    organisation && `Organisation: ${organisation}`,
    country && `Country: ${country}`,
    category === 'training' && dates && `Preferred dates / duration: ${dates}`,
    category === 'training' && participants && `Participants: ${participants}`,
    category === 'training' && location && `Preferred location / format: ${location}`,
    category === 'training' && needs && `Training objectives: ${needs}`,
    '',
    message,
  ].filter((line) => line !== false && line !== undefined).join('\n');

  return (
    <div className="w-full">
      {status === 'success' ? (
        <div role="status" className="py-12 font-josefin">
          <h2 className="font-francoisOne text-2xl text-primary mb-4">
            {fr ? 'Message envoyé !' : 'Message sent!'}
          </h2>
          <p>{fr ? 'Merci pour votre message. Notre équipe vous répondra dès que possible.' : 'Thank you for reaching out. Our team will reply as soon as possible.'}</p>
          <button type="button" onClick={() => setStatus('idle')} className="mt-6 underline text-primary">
            {fr ? 'Envoyer un autre message' : 'Send another message'}
          </button>
        </div>
      ) : (
        <form ref={form} onSubmit={sendEmail} className="mt-8 space-y-6">
          <div>
            <label htmlFor="contact-category" className={labelClass}>{fr ? 'Votre demande concerne…' : 'What would you like to discuss?'}</label>
            <select id="contact-category" value={category} onChange={(event) => setCategory(event.target.value as Category)} className={fieldClass}>
              {categories.map((item) => <option key={item.value} value={item.value}>{fr ? item.fr : item.en}</option>)}
            </select>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="contact-name" className={labelClass}>{fr ? 'Nom et prénom' : 'Full name'} *</label>
              <input id="contact-name" type="text" name="user_name" autoComplete="name" required className={fieldClass} />
            </div>
            <div>
              <label htmlFor="contact-email" className={labelClass}>{fr ? "Adresse e-mail" : "Email address"} *</label>
              <input id="contact-email" type="email" name="user_email" autoComplete="email" required className={fieldClass} />
            </div>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="contact-organisation" className={labelClass}>{fr ? 'Organisation (facultatif)' : 'Organisation (optional)'}</label>
              <input id="contact-organisation" value={organisation} onChange={(event) => setOrganisation(event.target.value)} className={fieldClass} />
            </div>
            <div>
              <label htmlFor="contact-country" className={labelClass}>{fr ? 'Pays (facultatif)' : 'Country (optional)'}</label>
              <input id="contact-country" value={country} onChange={(event) => setCountry(event.target.value)} className={fieldClass} />
            </div>
          </div>
          {category === 'training' && (
            <div className="space-y-5 bg-primary/5 p-5 md:p-7">
              <h3 className="font-francoisOne text-xl text-primary px-1">{fr ? 'Imaginons votre formation' : 'Let’s shape your training'}</h3>
              <p className="font-josefin">{fr ? 'Pas besoin d’avoir déjà un programme précis : quelques indications suffisent pour commencer.' : 'You do not need a fully defined programme. A few details are enough to start the conversation.'}</p>
              <div>
                <label htmlFor="training-needs" className={labelClass}>{fr ? 'Thèmes et compétences à développer' : 'Topics and skills you would like to develop'}</label>
                <textarea id="training-needs" rows={3} value={needs} onChange={(event) => setNeeds(event.target.value)} className={fieldClass} />
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="training-participants" className={labelClass}>{fr ? 'Public et nombre de participant·es' : 'Audience and number of participants'}</label>
                  <input id="training-participants" value={participants} onChange={(event) => setParticipants(event.target.value)} className={fieldClass} />
                </div>
                <div>
                  <label htmlFor="training-dates" className={labelClass}>{fr ? 'Période ou durée envisagée' : 'Preferred dates or duration'}</label>
                  <input id="training-dates" value={dates} onChange={(event) => setDates(event.target.value)} className={fieldClass} />
                </div>
              </div>
              <div>
                <label htmlFor="training-location" className={labelClass}>{fr ? 'Lieu ou format souhaité' : 'Preferred location or format'}</label>
                <input id="training-location" value={location} onChange={(event) => setLocation(event.target.value)} placeholder={fr ? 'À Pau, dans votre organisation, en ligne…' : 'In Pau, at your organisation, online…'} className={fieldClass} />
              </div>
            </div>
          )}
          <div>
            <label htmlFor="contact-message" className={labelClass}>{fr ? 'Parlez-nous de votre projet' : 'Tell us about your project'} *</label>
            <textarea id="contact-message" rows={6} required value={message} onChange={(event) => setMessage(event.target.value)} className={fieldClass} />
          </div>
          {/* Keep the existing EmailJS template variable so additional fields reach the inbox. */}
          <input type="hidden" name="message" value={summary} readOnly />
          <label htmlFor="contact-consent" className="flex items-start gap-3 font-josefin text-sm leading-relaxed">
            <input id="contact-consent" type="checkbox" required checked={consent} onChange={(event) => setConsent(event.target.checked)} className="mt-1 accent-primary" />
            {fr ? 'J’accepte que Rakonto utilise les informations fournies pour répondre à ma demande.' : 'I agree that Rakonto may use the information provided to respond to my enquiry.'} *
          </label>
          {status === 'error' && (
            <p role="alert" className="font-josefin text-sm text-red-700">
              {fr ? 'Le message n’a pas pu être envoyé. Veuillez réessayer.' : 'Your message could not be sent. Please try again.'}
            </p>
          )}
          <button type="submit" disabled={status === 'sending'} className="w-full bg-primary px-6 py-4 font-josefin font-bold text-background transition-opacity hover:opacity-85 disabled:opacity-50">
            {submitLabel}
          </button>
        </form>
      )}
    </div>
  );
}

export default ContactForm;
