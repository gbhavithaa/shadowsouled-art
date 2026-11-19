import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { fetchArtwork } from './data/catalogueApi';

function ProductPage() {
  const { type, id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setLoading(true);
    fetchArtwork(type, id).then((item) => { if (active) setProduct(item); }).finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [type, id]);
  if (loading) return <main className="product-page"><Link to={`/${type}`}>← Back to collection</Link><h1>Loading…</h1></main>;
  if (!product) return <main className="product-page"><Link to={`/${type}`}>← Back to collection</Link><h1>Piece not found.</h1></main>;
  return <main className="product-page"><header className="collection-header"><Link className="wordmark" to="/">Shadow Souled</Link><Link to={`/${type}`} className="back-link">← Back to {type}</Link></header><div className="product-detail"><div className="product-detail__image"><img src={product.image} alt={product.title} /></div><div className="product-detail__copy"><p className="eyebrow">{product.medium}</p><h1>{product.title}</h1><p>{product.description}</p><strong className="product-detail__price">{product.price}</strong><button className="cta-button" type="button">Add to bag <span>+</span></button><small>Online checkout coming soon.</small></div></div></main>;
}

export default ProductPage;
