import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import contactImage from '../assets/contact-headset-background.webp'
import './contact-us.css'

/**
 * Contact form endpoint for FormSubmit (formsubmit.co).
 * FORMSUBMIT_ID ends up in the public JavaScript, so a plain email address here
 * can be harvested by spam bots. Replace it with the random alias FormSubmit
 * shows after the form is activated (it looks like 'a1b2c3d4e5...'), and the
 * real inbox address stays private while messages still arrive there.
 */
const FORMSUBMIT_ID = 'care2elevate@gmail.com'
const contactEndpoint = `https://formsubmit.co/ajax/${FORMSUBMIT_ID}`

export default function ContactUs() {
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [email, setEmail] = useState('')
  // Buttons like "Book a Call" link here with ?subject= to pre-fill the form
  const [searchParams] = useSearchParams()
  const [subject, setSubject] = useState(() => (searchParams.get('subject') || '').slice(0, 50))
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState('idle')
  // Honeypot: hidden from people, but spam bots fill in every field they find.
  // FormSubmit discards any submission where _honey has a value.
  const [honey, setHoney] = useState('')

  async function handleSubmit(event) {
    event.preventDefault()

    // A filled honeypot means a bot: skip sending, but show the normal success
    // message so it gets no signal that it was caught
    if (honey) {
      setStatus('sent')
      return
    }

    setStatus('sending')

    try {
      const response = await fetch(contactEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          _subject: subject,
          firstName,
          lastName,
          email,
          message,
          _honey: honey,
        }),
      })
      const result = await response.json()

      if (!response.ok || result.success !== 'true') {
        throw new Error('Message could not be sent')
      }

      setFirstName('')
      setLastName('')
      setEmail('')
      setSubject('')
      setMessage('')
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  return (
    <main id="contact-section" className="contact-page">
      <div className="contact-panel" aria-labelledby="contact-title">
        <div className="contact-intro">
          <h1 id="contact-title">Contact Us</h1>
          <p>
            Share what’s on your mind. Your message will be sent directly to
            the Care2Elevate team.
          </p>
          <div className="contact-media">
            <img
              src={contactImage}
              alt="Smiling woman in hijab wearing a headset at her laptop"
              loading="lazy"
            />
          </div>
        </div>
        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="contact-form-row">
            <div className="contact-form-field">
              <label htmlFor="contact-first-name">First Name</label>
              <input
                id="contact-first-name"
                name="firstName"
                type="text"
                value={firstName}
                onChange={(event) => setFirstName(event.target.value)}
                maxLength={50}
                autoComplete="given-name"
                required
              />
            </div>
            <div className="contact-form-field">
              <label htmlFor="contact-last-name">Last Name</label>
              <input
                id="contact-last-name"
                name="lastName"
                type="text"
                value={lastName}
                onChange={(event) => setLastName(event.target.value)}
                maxLength={50}
                autoComplete="family-name"
                required
              />
            </div>
          </div>
          <label htmlFor="contact-email">Email</label>
          <input
            id="contact-email"
            name="email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            maxLength={50}
            autoComplete="email"
            required
          />
          <label htmlFor="contact-subject">Subject</label>
          <input
            id="contact-subject"
            name="subject"
            type="text"
            value={subject}
            onChange={(event) => setSubject(event.target.value)}
            maxLength={50}
            autoComplete="off"
            required
          />
          <label htmlFor="contact-message">Message</label>
          <textarea
            id="contact-message"
            name="message"
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            rows={7}
            maxLength={2000}
            required
          />
          {/* Honeypot field: kept off-screen and out of the tab order and accessibility tree */}
          <div className="contact-honeypot" aria-hidden="true">
            <label htmlFor="contact-website">Leave this field empty</label>
            <input
              id="contact-website"
              name="_honey"
              type="text"
              value={honey}
              onChange={(event) => setHoney(event.target.value)}
              tabIndex={-1}
              autoComplete="off"
            />
          </div>
          <button type="submit" className="home-cta home-cta-secondary" disabled={status === 'sending'}>
            {status === 'sending' ? 'Sending…' : 'Send Message'}
          </button>
          <p className={`contact-status contact-status-${status}`} aria-live="polite" role="status">
            {status === 'sent' && 'Your message has been sent. Thank you for reaching out.'}
            {status === 'error' && 'We couldn’t send your message. Please try again.'}
          </p>
        </form>
      </div>
    </main>
  )
}