import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { fetchCollection } from './data/catalogueApi';

const pageCopy = {
  originals: { eyebrow: 'One of one', title: <>The<br /><em>originals.</em></>, intro: 'Paintings made by hand, held in the world only once.' },
  postcards: { eyebrow: 'Small pieces of the work', title: <>Postcards<br /><em>for the things you mean to say.</em></>, intro: 'Printed from Ronit’s original work on heavyweight paper. The back is blank for words meant for someone else.' },
  bookmarks: { eyebrow: 'Keep a little art close', title: <>Between<br /><em>the pages.</em></>, intro: 'Small, tactile pieces for the stories you return to.' },
};

function CollectionPage() {
  const { type } = useParams();
  const copy = pageCopy[type] || pageCopy.originals;
  const [products, setProducts] = useState([]);

  useEffect(() => {
    let active = true;
    fetchCollection(type).then((items) => { if (active) setProducts(items); });
    return () => { active = false; };
  }, [type]);

  return <main className={`collection-page collection-page--${type}`}>
    <header className="collection-header"><Link className="wordmark" to="/">Shadow Souled</Link><nav><Link to="/originals">Originals</Link><Link to="/postcards">Postcards</Link><Link to="/bookmarks">Bookmarks</Link><Link to="/about">About</Link></nav></header>
    <section className="collection-intro"><Link className="back-link" to="/">← Back home</Link><p className="eyebrow">{copy.eyebrow}</p><h1>{copy.title}</h1><p className="collection-intro__copy">{copy.intro}</p></section>
    <section className="product-grid" aria-label={`${type} collection`}>
      {products.map((product, index) => <Link className="product-card" to={`/${type}/${product.id}`} key={product.id}><span className="product-card__number">0{index + 1}</span><div className="product-card__image"><img src={product.image} alt={product.title} /></div><div className="product-card__details"><div><h2>{product.title}</h2><p>{product.medium}</p></div><strong>{product.price}</strong></div></Link>)}
    </section>
  </main>;
}

export default CollectionPage;
