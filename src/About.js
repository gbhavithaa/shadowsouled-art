import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const workingPhotos = [
  {
    src: '/images/ronit-working-1.jpg',
    alt: 'Ronit working on a painting',
    caption: 'In the middle of making.',
    number: '01',
  },
  {
    src: '/images/ronit-working-2.jpg',
    alt: 'Ronit sharing his artwork on Church Street',
    caption: 'A weekend on Church Street.',
    number: '02',
  },
];

function WorkingPhoto({ photo, className = '' }) {
  const [loaded, setLoaded] = useState(true);

  return (
    <figure className={`about-photo ${className}`}>
      <div className="about-photo__image">
        {loaded ? (
          <img src={photo.src} alt={photo.alt} onError={() => setLoaded(false)} />
        ) : (
          <div className="about-photo__placeholder" aria-label="Artist photo to be added">
            <span>Photo to come</span>
          </div>
        )}
      </div>
      <figcaption><span>{photo.number}</span>{photo.caption}</figcaption>
    </figure>
  );
}

function About() {
  return (
    <main className="about-page">
      <header className="collection-header about-header">
        <Link className="wordmark" to="/">Shadow Souled</Link>
        <nav aria-label="Primary navigation">
          <Link to="/originals">Collection</Link>
          <Link to="/about" aria-current="page">Meet Ronit</Link>
          <Link to="/contact">Contact</Link>
        </nav>
      </header>

      <section className="about-intro">
        <p className="eyebrow">Artist, developer, usually carrying a sketchbook</p>
        <h1>Meet <em>Ronit.</em></h1>
        <p className="about-intro__copy">I’m a self-taught artist working mainly in watercolour and oil, alongside my day job as a developer at Deloitte.</p>
      </section>

      <section className="about-story" aria-label="About Ronit's work">
        <div className="about-story__copy">
          <p className="about-story__marker">Outside the day job / 01</p>
          <h2>Different tools.<br />Same <em>curiosity.</em></h2>
          <p>Art found its way into my life without a formal route. I taught myself by making things, getting them wrong, and coming back to the paper or canvas to try again.</p>
          <p>Watercolour lets me work with the unexpected; oil gives me time to stay with an image. The subjects change, but I’m drawn to the feelings and details that linger after everything else moves on.</p>
          <p className="about-authorship">No AI is ever used in my work.<br /><span>Just me, my materials, and the work of my hands.</span></p>
        </div>
        <WorkingPhoto photo={workingPhotos[0]} className="about-photo--large" />
      </section>

      <section className="about-process" aria-label="Ronit at work">
        <p className="eyebrow">Meet me out in the city</p>
        <div className="about-process__body">
          <div className="about-street-copy">
            <h2>Weekend evenings,<br /><em>Church Street.</em></h2>
            <p>I sell my art on Church Street in Bengaluru on weekend evenings. If you’re around, come have a look, say hi, and tell me what caught your eye. I’d love to meet you.</p>
            <Link className="text-link text-link--dark" to="/contact">Say hello <span>↗</span></Link>
          </div>
          <WorkingPhoto photo={workingPhotos[1]} className="about-photo--small" />
        </div>
      </section>

      <section className="about-end">
        <p className="eyebrow">A little more of the work</p>
        <h2>Made by hand.<br /><em>Meant to be lived with.</em></h2>
        <div className="about-end__links">
          <Link className="text-link" to="/originals">Explore the originals <span>↗</span></Link>
          <Link className="text-link" to="/contact">Get in touch <span>↗</span></Link>
        </div>
      </section>
    </main>
  );
}

export default About;
