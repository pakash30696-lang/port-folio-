import { useState } from 'react'
import { Send } from 'lucide-react'
import { profile } from '../config'

const initial = { name: '', email: '', subject: '', message: '' }
export default function ContactForm() {
  const [values, setValues] = useState(initial)
  const [status, setStatus] = useState({ type: '', message: '' })
  const [sending, setSending] = useState(false)
  const update = (event) => setValues(v => ({ ...v, [event.target.name]: event.target.value }))

  async function submit(event) {
    event.preventDefault()
    setStatus({ type: '', message: '' })
    if (!event.currentTarget.reportValidity()) return
    if (!profile.formEndpoint) {
      setStatus({ type: 'error', message: 'The contact form is not connected to a submission service yet. Please use the email button to contact me directly.' })
      return
    }
    setSending(true)
    try {
      const response = await fetch(profile.formEndpoint, {
        method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(values),
      })
      if (!response.ok) throw new Error('The message could not be sent. Please try again or email me directly.')
      setStatus({ type: 'success', message: 'Your message was sent successfully. Thank you!' })
      setValues(initial)
    } catch (error) {
      setStatus({ type: 'error', message: error.message || 'Something went wrong. Please email me directly.' })
    } finally { setSending(false) }
  }

  return <form className="contact-form" onSubmit={submit}>
    <div className="form-grid">
      <label>Your name<input name="name" value={values.name} onChange={update} placeholder="Enter your name" required minLength="2" /></label>
      <label>Email address<input type="email" name="email" value={values.email} onChange={update} placeholder="you@example.com" required /></label>
    </div>
    <label>Subject<input name="subject" value={values.subject} onChange={update} placeholder="What would you like to discuss?" required /></label>
    <label>Message<textarea name="message" value={values.message} onChange={update} placeholder="Write your message..." rows="5" required minLength="10" /></label>
    {status.message && <p role="status" className={`form-status ${status.type}`}>{status.message}</p>}
    <button className="button button-primary submit-button" type="submit" disabled={sending}><Send size={17} />{sending ? 'Sending…' : 'Send message'}</button>
  </form>
}
