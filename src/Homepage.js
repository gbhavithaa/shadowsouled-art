import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchFeaturedOriginals } from './data/catalogueApi';

function Homepage() {
  const [featuredArt, setFeaturedArt] = useState([]);

  useEffect(() => {
    fetchFeaturedOriginals().then((items) => setFeaturedArt(items.map((art, index) => ({ ...art, className: `featured-card--${['tall', 'wide', 'square'][index]}` }))));
  }, []);

  return (
    <main className="home-page">
      <section className="hero">
        <header className="site-header">
          <Link className="wordmark" to="/" aria-label="Shadow Souled home">Shadow Souled</Link>
          <nav aria-label="Primary navigation">
            <Link to="/originals">Collection</Link><Link to="/about">Ronit</Link><Link to="/contact">Contact</Link>
          </nav>
        </header>
        <div className="hero__art" role="img" aria-label="A painting by Ronit" style={{ backgroundImage: featuredArt[0]?.image ? `linear-gradient(90deg, rgba(15,14,13,.08), rgba(15,14,13,.2)), url("${featuredArt[0].image}")` : 'none' }} />
        <div className="hero__content">
          <p className="eyebrow">Original work by Ronit</p>
          <h2>For the parts<br />of you that<br /><em>stay in the dark.</em></h2>
          <Link className="text-link" to="/originals">View the collection <span>↓</span></Link>
        </div>
        <p className="hero__number">01 / 03</p>
      </section>

      <section className="manifesto">
        <p className="manifesto__marker">Shadow Souled / 2026</p>
        <p className="manifesto__copy">Paintings made from memory, ache, obsession, and the things we learn to carry quietly.</p>
        <Link className="text-link text-link--dark" to="/about">Meet Ronit <span>↗</span></Link>
      </section>

      <section className="featured" aria-labelledby="featured-heading">
        <div className="section-heading">
          <p className="eyebrow">Selected originals</p>
          <h2 id="featured-heading">Featured<br /><em>works.</em></h2>
          <Link className="text-link" to="/originals">See all work <span>↗</span></Link>
        </div>
        <div className="featured-grid">
          {featuredArt.map((art, index) => (
            <Link to={`/originals/${art.id}`} className={`featured-card ${art.className}`} key={art.id}>
              <span className="featured-card__index">0{index + 1}</span>
              <img src={art.image} alt={art.title} />
              <div className="featured-card__details"><div><h3>{art.title}</h3><p>{art.medium}</p></div><strong>{art.price}</strong></div>
            </Link>
          ))}
        </div>
      </section>

      <section className="paper-things">
        <div><p className="eyebrow">Made to be held</p><h2>Paper<br /><em>things.</em></h2><p>Small pieces of the work, made to travel, gift, and keep close.</p></div>
        <div className="paper-things__links"><Link to="/postcards"><span>01</span><strong>Postcards</strong><small>A piece of art, sent with words. ↗</small></Link><Link to="/bookmarks"><span>02</span><strong>Bookmarks</strong><small>Small works for the stories you return to. ↗</small></Link></div>
      </section>

      <section className="closing-cta">
        <p className="eyebrow">Own an original</p>
        <h2>Some things are<br />better <em>felt</em> in person.</h2>
        <Link className="cta-button" to="/contact">Enquire about a piece <span>↗</span></Link>
      </section>
    </main>
  );
}

export default Homepage;
