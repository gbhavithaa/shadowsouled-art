import React from 'react';
import { Link } from 'react-router-dom';

const WHATSAPP_NUMBER = '919773781479';

function Contact() {
  function handleSubmit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const message = [
      `Hi Ronit, I'm ${form.get('name')}.`,
      `You can reach me at ${form.get('email')}.`,
      '',
      form.get('message'),
    ].join('\n');

    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  }

  return (
    <main className="contact-page">
      <header className="collection-header about-header contact-header">
        <Link className="wordmark" to="/">Shadow Souled</Link>
        <nav aria-label="Primary navigation">
          <Link to="/originals">Collection</Link>
          <Link to="/about">Meet Ronit</Link>
          <Link to="/contact" aria-current="page">Contact</Link>
        </nav>
      </header>

      <section className="contact-intro">
        <p className="eyebrow">Questions, commissions, or just a hello</p>
        <h1>Let’s <em>talk.</em></h1>
        <p className="contact-intro__copy">Curious about a piece, or saw something you liked on Church Street? Send me a note. I’d love to hear from you.</p>
      </section>

      <section className="contact-content" aria-label="Contact Ronit">
        <div className="contact-note">
          <p className="about-story__marker">Get in touch / 01</p>
          <h2>Good things<br />start with <em>hello.</em></h2>
          <p>Tell me what caught your eye, ask about an original, or just say hi. I usually reply as soon as I can.</p>
          <div className="contact-direct">
            <a href="https://instagram.com/shadowsouled" target="_blank" rel="noopener noreferrer">
              <span>Instagram</span><strong>@shadowsouled</strong><span aria-hidden="true">↗</span>
            </a>
            <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer">
              <span>WhatsApp</span><strong>Message Ronit</strong><span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <p className="eyebrow">Write me a note</p>
          <label className="contact-field">
            <span>Your name</span>
            <input name="name" type="text" autoComplete="name" placeholder="What should I call you?" required />
          </label>
          <label className="contact-field">
            <span>Your email</span>
            <input name="email" type="email" autoComplete="email" placeholder="Where can I reply?" required />
          </label>
          <label className="contact-field">
            <span>Your message</span>
            <textarea name="message" rows="5" placeholder="Tell me a little about it…" required />
          </label>
          <button className="contact-submit" type="submit">Continue to WhatsApp <span aria-hidden="true">↗</span></button>
          <p className="contact-form__hint">Your message will open in WhatsApp, ready for you to send.</p>
        </form>
      </section>

      <section className="contact-end">
        <p className="eyebrow">Still looking around?</p>
        <h2>There’s more to <em>see.</em></h2>
        <Link className="text-link" to="/originals">Explore the collection <span>↗</span></Link>
      </section>
    </main>
  );
}

export default Contact;
