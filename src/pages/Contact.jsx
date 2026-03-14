import { useState } from 'react'
import './Contact.css'

export default function Contact() {
  const [form, setForm] = useState({ name:'', email:'', subject:'', message:'' })
  const [sent, setSent] = useState(false)
  const handleChange = e => setForm(f => ({...f, [e.target.name]: e.target.value}))
  const handleSubmit = e => { e.preventDefault(); setSent(true) }

  return (
    <main className="contact page-enter">
      <section className="page-hero">
        <div className="page-hero__inner">
          <p className="page-hero__eyebrow">Get in Touch</p>
          <h1 className="page-hero__title">We'd love to<br /><em>hear from you.</em></h1>
        </div>
      </section>
      <section className="contact-section">
        <div className="contact-section__inner">
          <div className="contact-info">
            <div className="contact-info__block">
              <p className="contact-info__label">Studio</p>
              <p>Ahmedabad, India</p>
            </div>
            <div className="contact-info__block">
              <p className="contact-info__label">Email</p>
              <a href="mailto:thehouseofmikuandminnie@gmail.com">thehouseofmikuandminnie@gmail.com</a>
            </div>
            <div className="contact-info__block">
              <p className="contact-info__label">Hours</p>
              <p>Mon – Sat, 10am – 7pm IST</p>
              <p>Sunday, by appointment</p>
            </div>
            <div className="contact-info__block">
              <p className="contact-info__label">Follow</p>
              <div className="contact-socials">
                <a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram</a>
                <a href="https://pinterest.com" target="_blank" rel="noreferrer">Pinterest</a>
              </div>
            </div>
          </div>
          <div className="contact-form-wrap">
            {sent ? (
              <div className="contact-success">
                <span className="contact-success__icon">✦</span>
                <h2>Thank you, {form.name}.</h2>
                <p>We've received your message and will be in touch within 1–2 business days.</p>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="form-field"><label>Name</label><input name="name" type="text" placeholder="Your full name" value={form.name} onChange={handleChange} required /></div>
                  <div className="form-field"><label>Email</label><input name="email" type="email" placeholder="your@email.com" value={form.email} onChange={handleChange} required /></div>
                </div>
                <div className="form-field"><label>Subject</label><input name="subject" type="text" placeholder="What's this about?" value={form.subject} onChange={handleChange} required /></div>
                <div className="form-field"><label>Message</label><textarea name="message" placeholder="Tell us everything..." rows={6} value={form.message} onChange={handleChange} required /></div>
                <button type="submit" className="btn btn--primary">Send Message</button>
              </form>
            )}
          </div>
        </div>
      </section>
    </main>
  )
}
