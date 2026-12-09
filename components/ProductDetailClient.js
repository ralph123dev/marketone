'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  allProducts,
  formatPrice,
  getProductById,
} from '@/data/products';
import { useCart } from './CartProvider';
import ProductCard from './ProductCard';
import Reveal from './Reveal';

const CATEGORY_LABELS = {
  femmes: { label: 'Femmes', href: '/femmes' },
  hommes: { label: 'Hommes', href: '/hommes' },
  nouveautes: { label: 'Nouveautés', href: '/nouveautes' },
};

const TOP_THREE_IDS = new Set([1, 2, 3, 7, 8, 9, 101, 102, 103, 201, 202, 203]);

export default function ProductDetailClient({ productId }) {
  const product = getProductById(productId);
  const {
    add,
    openCart,
    user,
    getComments,
    addComment,
    openAuthPrompt,
    recordOrder,
  } = useCart();

  const [selectedSize, setSelectedSize] = useState(
    product?.sizes?.[0] || 'M',
  );
  const [quantity, setQuantity] = useState(1);
  const [addedFeedback, setAddedFeedback] = useState(false);

  const [commentText, setCommentText] = useState('');
  const [commentError, setCommentError] = useState('');
  const [commentSuccess, setCommentSuccess] = useState('');
  const [showAuthNotice, setShowAuthNotice] = useState(false);

  const [orderOpen, setOrderOpen] = useState(false);
  const [orderName, setOrderName] = useState('');
  const [orderPhone, setOrderPhone] = useState('');
  const [orderAddress, setOrderAddress] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState(null);

  if (!product) {
    return (
      <section className="page-width mo-empty-section">
        <div className="mo-empty-card">
          <p className="mo-empty-title">Article introuvable</p>
          <Link href="/" className="button button-dark">
            Retour à l’accueil
          </Link>
        </div>
      </section>
    );
  }

  const availableStock = product.stock ?? 5;
  const hasDetailGradient = TOP_THREE_IDS.has(product.id);
  const categoryInfo = CATEGORY_LABELS[product.category] || {
    label: 'Collection',
    href: '/recherche',
  };
  const comments = getComments(product.id);
  const related = allProducts
    .filter((p) => p.id !== product.id && p.category === product.category)
    .slice(0, 3);

  const handleAddToCart = () => {
    add(product, selectedSize, quantity);
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 2000);
  };

  const handleOpenImmediateOrder = () => {
    if (user && !orderName) {
      setOrderName(`${user.prenom} ${user.nom}`);
    }
    setConfirmedOrder(null);
    setOrderOpen(true);
  };

  const handleImmediateOrderSubmit = (e) => {
    e.preventDefault();
    const created = recordOrder({
      items: [
        {
          name: product.name,
          size: selectedSize,
          quantity,
          price: product.price,
        },
      ],
      total: product.price * quantity,
      customer: orderName.trim(),
      phone: orderPhone.trim(),
      address: orderAddress.trim(),
    });
    setConfirmedOrder(created);
    setOrderPhone('');
    setOrderAddress('');
  };

  const handleCommentTrigger = () => {
    if (!user) {
      setShowAuthNotice(true);
      openAuthPrompt(
        `/produits/${product.id}#commentaires`,
        'Pour commenter cet article, veuillez d’abord créer votre compte ou vous connecter à votre compte.',
      );
      return;
    }
    setShowAuthNotice(false);
  };

  const handleCommentSubmit = (e) => {
    e.preventDefault();
    if (!user) {
      handleCommentTrigger();
      return;
    }
    const res = addComment(product.id, commentText);
    if (!res.ok) {
      setCommentError(res.error || 'Veuillez écrire un commentaire.');
      return;
    }
    setCommentText('');
    setCommentError('');
    setCommentSuccess('Votre commentaire a été publié !');
    setTimeout(() => setCommentSuccess(''), 3000);
  };

  return (
    <>
      <section className="mo-detail-section page-width">
        <nav className="mo-breadcrumb" aria-label="Fil d’Ariane">
          <Link href="/">Accueil</Link>
          <span aria-hidden="true">/</span>
          <Link href={categoryInfo.href}>{categoryInfo.label}</Link>
          <span aria-hidden="true">/</span>
          <span>{product.name}</span>
        </nav>

        <div className="mo-detail-grid">
          <Reveal className="mo-detail-gallery">
            <div className="mo-detail-image-frame">
              <Image
                src={product.image}
                alt={product.imageAlt}
                fill
                priority
                sizes="(max-width: 820px) 100vw, 48vw"
                className="mo-detail-photo"
              />
              {hasDetailGradient && (
                <span className="product-image-gradient" aria-hidden="true" />
              )}
              <span className="product-tag">{product.tag}</span>
            </div>
          </Reveal>

          <Reveal className="mo-detail-summary" delay={80}>
            <p className="eyebrow">{categoryInfo.label.toUpperCase()}</p>
            <h1>{product.name}</h1>

            <div className="mo-detail-price-row">
              <strong className="mo-detail-price">
                {formatPrice(product.price)}
              </strong>
              <span className="mo-delivery-pill">Paiement à la livraison</span>
            </div>

            <p className="mo-detail-stock">
              Quantité disponible :{' '}
              <strong>
                {availableStock} article{availableStock > 1 ? 's' : ''}
              </strong>
            </p>

            <p className="mo-detail-short">{product.description}</p>
            <p className="mo-detail-description">{product.longDescription}</p>

            {product.sizes && product.sizes.length > 0 && (
              <div className="mo-option-block">
                <span className="mo-option-label">
                  Taille : <strong>{selectedSize}</strong>
                </span>
                <div className="mo-size-list">
                  {product.sizes.map((size) => (
                    <button
                      type="button"
                      key={size}
                      className={`mo-size-btn${selectedSize === size ? ' is-selected' : ''}`}
                      onClick={() => setSelectedSize(size)}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="mo-option-block">
              <span className="mo-option-label">
                Quantité (max {availableStock})
              </span>
              <div className="mo-qty-controls mo-qty-lg">
                <button
                  type="button"
                  aria-label="Diminuer la quantité"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                >
                  −
                </button>
                <span>{quantity}</span>
                <button
                  type="button"
                  aria-label="Augmenter la quantité"
                  onClick={() =>
                    setQuantity((q) => Math.min(availableStock, q + 1))
                  }
                >
                  +
                </button>
              </div>
            </div>

            <div className="mo-detail-cta-group">
              <button
                type="button"
                className="button button-dark mo-btn-cart"
                onClick={handleAddToCart}
              >
                {addedFeedback
                  ? '✓ Ajouté au panier'
                  : 'Ajouter au panier'}
              </button>

              <button
                type="button"
                className="mo-btn-sky"
                onClick={handleOpenImmediateOrder}
              >
                Commander tout de suite
              </button>
            </div>

            {addedFeedback && (
              <p className="mo-added-hint">
                Article ajouté !{' '}
                <button
                  type="button"
                  className="mo-inline-switch"
                  onClick={openCart}
                >
                  Ouvrir mon panier →
                </button>
              </p>
            )}

            <p className="mo-detail-perks">Paiement à la livraison</p>
          </Reveal>
        </div>
      </section>

      {orderOpen && (
        <div
          className="mo-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="instant-order-title"
          onClick={() => setOrderOpen(false)}
        >
          <div
            className="mo-modal mo-modal-wide"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="mo-modal-close"
              aria-label="Fermer la fenêtre de commande"
              onClick={() => setOrderOpen(false)}
            >
              ×
            </button>

            {confirmedOrder ? (
              <div className="mo-order-confirmed">
                <span className="mo-check-circle">✓</span>
                <h2 id="instant-order-title">Commande enregistrée !</h2>
                <p>
                  Merci <strong>{confirmedOrder.customer}</strong>. Votre
                  commande <strong>{confirmedOrder.id}</strong> pour{' '}
                  <strong>
                    {quantity} × {product.name} ({selectedSize})
                  </strong>{' '}
                  d’un montant de{' '}
                  <strong>{formatPrice(confirmedOrder.total)}</strong> a bien été
                  prise en compte (paiement à la livraison).
                </p>
                <button
                  type="button"
                  className="button button-dark"
                  onClick={() => setOrderOpen(false)}
                >
                  Fermer
                </button>
              </div>
            ) : (
              <>
                <p className="eyebrow">COMMANDE RAPIDE</p>
                <h2 id="instant-order-title">Commander tout de suite</h2>
                <p className="mo-modal-text">
                  <strong>{product.name}</strong> — Taille {selectedSize} ×{' '}
                  {quantity} ·{' '}
                  <strong>{formatPrice(product.price * quantity)}</strong>
                </p>
                <form
                  className="mo-auth-form"
                  onSubmit={handleImmediateOrderSubmit}
                >
                  <label>
                    Nom complet
                    <input
                      type="text"
                      placeholder="Prénom et Nom"
                      value={orderName}
                      onChange={(e) => setOrderName(e.target.value)}
                      required
                    />
                  </label>
                  <label>
                    Téléphone
                    <input
                      type="tel"
                      placeholder="Ex : +225 07 00 00 00 00"
                      value={orderPhone}
                      onChange={(e) => setOrderPhone(e.target.value)}
                      required
                    />
                  </label>
                  <label>
                    Adresse de livraison
                    <input
                      type="text"
                      placeholder="Ville, quartier, indications"
                      value={orderAddress}
                      onChange={(e) => setOrderAddress(e.target.value)}
                      required
                    />
                  </label>
                  <div className="mo-modal-actions">
                    <button type="submit" className="mo-btn-sky">
                      Confirmer la commande (
                      {formatPrice(product.price * quantity)})
                    </button>
                    <button
                      type="button"
                      className="mo-btn-outline"
                      onClick={() => setOrderOpen(false)}
                    >
                      Annuler
                    </button>
                  </div>
                </form>
              </>
            )}
          </div>
        </div>
      )}

      <section
        className="mo-comments-section page-width"
        id="commentaires"
        aria-labelledby="comments-heading"
      >
        <Reveal className="mo-comments-grid">
          <div className="mo-comments-list-wrap">
            <p className="eyebrow">AVIS CLIENTS</p>
            <h2 id="comments-heading">
              Commentaires sur cet article ({comments.length})
            </h2>

            {comments.length === 0 ? (
              <p className="mo-muted-empty">
                Aucun commentaire n’a encore été publié pour cet article. Soyez
                le premier à partager votre avis !
              </p>
            ) : (
              <ul className="mo-comments-feed">
                {comments.map((c) => (
                  <li key={c.id} className="mo-comment-card">
                    <div className="mo-comment-card-head">
                      <span className="review-avatar" aria-hidden="true">
                        {c.author.charAt(0).toUpperCase()}
                      </span>
                      <div>
                        <strong>{c.author}</strong>
                        <small>{c.date}</small>
                      </div>
                    </div>
                    <p>{c.text}</p>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="mo-comments-form-wrap">
            <h3>Laisser un commentaire</h3>
            {user ? (
              <form className="mo-comment-form" onSubmit={handleCommentSubmit}>
                <p className="mo-comment-author-note">
                  Connecté en tant que{' '}
                  <strong>
                    {user.prenom} {user.nom}
                  </strong>
                </p>
                <textarea
                  rows={4}
                  value={commentText}
                  onChange={(e) => {
                    setCommentText(e.target.value);
                    setCommentError('');
                  }}
                  placeholder="Écrivez votre commentaire à propos de cet article..."
                  required
                />
                {commentError && (
                  <p className="mo-form-error">{commentError}</p>
                )}
                {commentSuccess && (
                  <p className="mo-form-success">{commentSuccess}</p>
                )}
                <button type="submit" className="button button-dark">
                  Publier mon commentaire
                </button>
              </form>
            ) : (
              <div className="mo-comment-auth-gate">
                <p>
                  Vous souhaitez donner votre avis ou poser une question sur{' '}
                  <strong>{product.name}</strong> ?
                </p>
                <button
                  type="button"
                  className="button button-dark"
                  onClick={handleCommentTrigger}
                >
                  Commenter cet article
                </button>
                {showAuthNotice && (
                  <div className="mo-auth-inline-alert">
                    <p>
                      Veuillez d’abord créer votre compte ou vous connecter à
                      votre compte pour publier un commentaire.
                    </p>
                    <div className="mo-modal-actions">
                      <Link
                        href={`/profil?mode=register&redirect=${encodeURIComponent(`/produits/${product.id}#commentaires`)}`}
                        className="button button-dark"
                      >
                        Créer un compte
                      </Link>
                      <Link
                        href={`/profil?mode=login&redirect=${encodeURIComponent(`/produits/${product.id}#commentaires`)}`}
                        className="mo-btn-outline"
                      >
                        Se connecter
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </Reveal>
      </section>

      {related.length > 0 && (
        <section className="product-section page-width">
          <div className="section-heading">
            <div>
              <p className="eyebrow">DANS LA MÊME COLLECTION</p>
              <h2>Vous aimerez aussi</h2>
            </div>
            <Link className="text-link" href={categoryInfo.href}>
              Tout voir <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <div className="product-grid">
            {related.map((item, idx) => (
              <ProductCard
                key={item.id}
                product={item}
                hasGradient={idx < 3}
                index={idx}
              />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
