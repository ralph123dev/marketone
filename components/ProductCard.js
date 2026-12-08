'use client';
import { useState } from 'react';
import Image from 'next/image';
import { useCart } from './CartProvider';

const formatPrice = (price) => `${new Intl.NumberFormat('fr-FR').format(price)} FCFA`;

export default function ProductCard({ product }) {
  const { add } = useCart();
  const [added, setAdded] = useState(false);

  return (
    <article className="product-card">
      <div className="product-visual">
        <Image className="product-photo" src={product.image} alt={product.imageAlt} fill sizes="(max-width: 700px) 46vw, (max-width: 1100px) 30vw, 350px" style={{ objectPosition: `${product.position}% center`, filter: product.filter }} />
        <span className="product-tag">{product.tag}</span>
        <button className={`quick-add${added ? ' is-added' : ''}`} type="button" aria-label={added ? `${product.name} ajouté au panier` : `Ajouter ${product.name} au panier`} onClick={() => { add(); setAdded(true); }}>{added ? '✓' : '+'}</button>
      </div>
      <div className="product-info"><div><h3>{product.name}</h3><p>{product.description}</p></div><span className="product-price">{formatPrice(product.price)}</span></div>
    </article>
  );
}
