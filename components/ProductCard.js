'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { formatPrice } from '@/data/products';
import { useCart } from './CartProvider';
import Reveal from './Reveal';

export default function ProductCard({
  product,
  hasGradient = false,
  index = 0,
}) {
  const { add, getComments, openQuickComment } = useCart();
  const [added, setAdded] = useState(false);
  const commentsCount = getComments(product.id).length;
  const stock = product.stock ?? 5;

  const handleAdd = () => {
    add(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  };

  return (
    <Reveal
      as="article"
      className="product-card"
      delay={(index % 3) * 65}
    >
      <div className="product-visual">
        <Link
          href={`/produits/${product.id}`}
          className="product-visual-link"
          aria-label={`Voir les détails de ${product.name}`}
        >
          <Image
            className="product-photo"
            src={product.image}
            alt={product.imageAlt}
            fill
            sizes="(max-width: 700px) 46vw, (max-width: 1100px) 30vw, 350px"
            style={{
              objectPosition: `${product.position ?? 50}% ${product.verticalPos ?? 18}%`,
              filter: product.filter || 'none',
            }}
          />
          {hasGradient && (
            <span className="product-image-gradient" aria-hidden="true" />
          )}
        </Link>
        <span className="product-tag">{product.tag}</span>
        <button
          className={`quick-add${added ? ' is-added' : ''}`}
          type="button"
          aria-label={
            added
              ? `${product.name} ajouté au panier`
              : `Ajouter ${product.name} au panier`
          }
          onClick={handleAdd}
        >
          {added ? '✓' : '+'}
        </button>
      </div>

      <div className="product-info">
        <div>
          <h3>
            <Link href={`/produits/${product.id}`}>{product.name}</Link>
          </h3>
          <p>{product.description}</p>
          <p className="product-stock">
            Disponible : <strong>{stock}</strong>
          </p>
        </div>
        <span className="product-price">{formatPrice(product.price)}</span>
      </div>

      <div className="product-card-actions">
        <button
          type="button"
          className={`card-action-btn${added ? ' is-added' : ''}`}
          onClick={handleAdd}
        >
          {added ? '✓ Ajouté' : 'Ajouter au panier'}
        </button>
        <button
          type="button"
          className="card-action-btn card-comment-btn"
          onClick={() =>
            openQuickComment(product, `/produits/${product.id}#commentaires`)
          }
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          </svg>
          <span>
            Commenter{commentsCount > 0 ? ` (${commentsCount})` : ''}
          </span>
        </button>
      </div>
    </Reveal>
  );
}
