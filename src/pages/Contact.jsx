import { useState } from 'react'

function Contact() {
  const [details, setDetails] = useState({ name: '', email: '', message: '' })

  function handleSubmit(event) {
    event.preventDefault()
    const subject = encodeURIComponent(`Portfolio enquiry from ${details.name}`)
    const body = encodeURIComponent(`Name: ${details.name}\nEmail: ${details.email}\n\n${details.message}`)
    window.location.href = `mailto:aadewus7@my.centennialcollege.ca?subject=${subject}&body=${body}`
  }

  return (
    <main className="page-section contact-page">
      <p className="section-label">CONTACT</p>
      <h1 className="page-heading">Let’s create something meaningful.</h1>
      <p className="page-description">
        For co-op opportunities, junior technology roles or project collaboration,
        reach out by email, LinkedIn or the message form below.
      </p>

      <section className="contact-layout">
        <aside className="contact-information contact-panel">
          <h2>Let’s connect.</h2>
          <p>
            I am a Software Engineering Technology - AI co-op student at
            Centennial College, based in Scarborough, Ontario.
          </p>
          <div className="contact-details">
            <p><strong>Location</strong>Toronto, Ontario, Canada</p>
            <p><strong>Email</strong><a href="mailto:aadewus7@my.centennialcollege.ca">aadewus7@my.centennialcollege.ca</a></p>
            <p><strong>LinkedIn</strong><a href="https://www.linkedin.com/in/janet-adewusi-b044763a0/" target="_blank" rel="noreferrer">View my LinkedIn profile</a></p>
            <p><strong>GitHub</strong><a href="https://github.com/janet1090" target="_blank" rel="noreferrer">View my GitHub profile</a></p>
          </div>
        </aside>

        <form className="contact-form" onSubmit={handleSubmit}>
          <p className="project-number">SEND A MESSAGE</p>
          <h2>Start a conversation.</h2>
          <p className="form-introduction">Submitting opens your email application with the message already addressed to me.</p>
          <label>
            Your name
            <input required name="name" value={details.name} onChange={(event) => setDetails({ ...details, name: event.target.value })} />
          </label>
          <label>
            Your email
            <input required type="email" name="email" value={details.email} onChange={(event) => setDetails({ ...details, email: event.target.value })} />
          </label>
          <label>
            Message
            <textarea required name="message" rows="5" value={details.message} onChange={(event) => setDetails({ ...details, message: event.target.value })} />
          </label>
          <button className="primary-button submit-button" type="submit">Create email message</button>
        </form>
      </section>
    </main>
  )
}

export default Contact
