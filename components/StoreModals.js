'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { formatPrice } from '@/data/products';
import { useCart } from './CartProvider';

export default function StoreModals() {
  const {
    cartItems,
    subtotal,
    cartOpen,
    closeCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    recordOrder,
    user,
    authModal,
    closeAuthPrompt,
    commentModalProduct,
    closeQuickComment,
    getComments,
    addComment,
  } = useCart();

  const [commentText, setCommentText] = useState('');
  const [commentError, setCommentError] = useState('');
  const [commentSuccess, setCommentSuccess] = useState(false);

  const [checkoutMode, setCheckoutMode] = useState(false);
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [orderNotice, setOrderNotice] = useState(null);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (authModal.open) closeAuthPrompt();
        if (commentModalProduct) closeQuickComment();
        if (cartOpen) closeCart();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [authModal.open, commentModalProduct, cartOpen, closeAuthPrompt, closeQuickComment, closeCart]);

  const handleQuickCommentSubmit = (e) => {
    e.preventDefault();
    if (!commentModalProduct) return;
    const res = addComment(commentModalProduct.id, commentText);
    if (!res.ok) {
      setCommentError(res.error || 'Impossible d’ajouter le commentaire.');
      return;
    }
    setCommentText('');
    setCommentError('');
    setCommentSuccess(true);
    setTimeout(() => setCommentSuccess(false), 2500);
  };

  const handleCartCheckout = (e) => {
    e.preventDefault();
    if (!phone.trim() || !address.trim()) return;
    const created = recordOrder({
      items: cartItems.map((i) => ({
        name: i.product.name,
        size: i.size,
        quantity: i.quantity,
        price: i.product.price,
      })),
      total: subtotal,
      customer: user ? `${user.prenom} ${user.nom}` : 'Client invité',
      phone: phone.trim(),
      address: address.trim(),
    });
    clearCart();
    setCheckoutMode(false);
    setPhone('');
    setAddress('');
    setOrderNotice(created.id);
  };

  const modalComments = commentModalProduct ? getComments(commentModalProduct.id) : [];

  return (
    <>
      {authModal.open && (
        <div
          className="mo-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="auth-prompt-title"
          onClick={closeAuthPrompt}
        >
          <div className="mo-modal" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="mo-modal-close"
              aria-label="Fermer la fenêtre"
              onClick={closeAuthPrompt}
            >
              ×
            </button>
            <p className="eyebrow">COMPTE REQUIS</p>
            <h2 id="auth-prompt-title">Connectez-vous pour commenter</h2>
            <p className="mo-modal-text">{authModal.reason}</p>
            <div className="mo-modal-actions">
              <Link
                href={`/profil?mode=register&redirect=${encodeURIComponent(authModal.redirectPath || '/')}`}
                className="button button-dark"
                onClick={closeAuthPrompt}
              >
                Créer un compte
              </Link>
              <Link
                href={`/profil?mode=login&redirect=${encodeURIComponent(authModal.redirectPath || '/')}`}
                className="mo-btn-outline"
                onClick={closeAuthPrompt}
              >
                Se connecter
              </Link>
            </div>
          </div>
        </div>
      )}

      {commentModalProduct && (
        <div
          className="mo-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="quick-comment-title"
          onClick={closeQuickComment}
        >
          <div className="mo-modal mo-modal-wide" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="mo-modal-close"
              aria-label="Fermer la fenêtre"
              onClick={closeQuickComment}
            >
              ×
            </button>
            <p className="eyebrow">AVIS SUR L’ARTICLE</p>
            <h2 id="quick-comment-title">{commentModalProduct.name}</h2>
            {user && (
              <p className="mo-comment-author-note">
                Vous publiez en tant que <strong>{user.prenom} {user.nom}</strong>
              </p>
            )}

            <form className="mo-comment-form" onSubmit={handleQuickCommentSubmit}>
              <textarea
                rows={3}
                value={commentText}
                onChange={(e) => {
                  setCommentText(e.target.value);
                  setCommentError('');
                }}
                placeholder="Partagez votre avis sur la coupe, le tissu ou la taille..."
                required
              />
              {commentError && <p className="mo-form-error">{commentError}</p>}
              {commentSuccess && (
                <p className="mo-form-success">Votre commentaire a bien été publié !</p>
              )}
              <div className="mo-modal-actions">
                <button type="submit" className="button button-dark">
                  Publier le commentaire
                </button>
                <Link
                  href={`/produits/${commentModalProduct.id}#commentaires`}
                  className="mo-btn-outline"
                  onClick={closeQuickComment}
                >
                  Voir la fiche produit
                </Link>
              </div>
            </form>

            <div className="mo-modal-comments-list">
              <h3>Commentaires ({modalComments.length})</h3>
              {modalComments.length === 0 ? (
                <p className="mo-muted-empty">Aucun commentaire pour cet article pour le moment.</p>
              ) : (
                <ul>
                  {modalComments.map((c) => (
                    <li key={c.id} className="mo-comment-item">
                      <div className="mo-comment-meta">
                        <strong>{c.author}</strong>
                        <span>{c.date}</span>
                      </div>
                      <p>{c.text}</p>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      )}

      {cartOpen && (
        <div
          className="mo-drawer-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cart-drawer-title"
          onClick={() => {
            setOrderNotice(null);
            closeCart();
          }}
        >
          <aside className="mo-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="mo-drawer-header">
              <div>
                <p className="eyebrow">VOTRE SÉLECTION</p>
                <h2 id="cart-drawer-title">Votre Panier</h2>
              </div>
              <button
                type="button"
                className="mo-modal-close mo-drawer-close"
                aria-label="Fermer le panier"
                onClick={() => {
                  setOrderNotice(null);
                  closeCart();
                }}
              >
                ×
              </button>
            </div>

            <div className="mo-drawer-body">
              {orderNotice ? (
                <div className="mo-order-confirmed">
                  <span className="mo-check-circle">✓</span>
                  <h3>Commande enregistrée !</h3>
                  <p>
                    Référence <strong>{orderNotice}</strong>. Notre équipe vous contactera
                    rapidement pour confirmer la livraison (paiement à la livraison).
                  </p>
                  <button
                    type="button"
                    className="button button-dark"
                    onClick={() => {
                      setOrderNotice(null);
                      closeCart();
                    }}
                  >
                    Continuer mes achats
                  </button>
                </div>
              ) : cartItems.length === 0 ? (
                <div className="mo-drawer-empty">
                  <p>Votre panier est vide pour le moment.</p>
                  <Link href="/femmes" className="button button-dark" onClick={closeCart}>
                    Découvrir nos articles
                  </Link>
                </div>
              ) : (
                <>
                  <ul className="mo-cart-list">
                    {cartItems.map(({ product, size, quantity }) => (
                      <li key={`${product.id}-${size}`} className="mo-cart-row">
                        <Link
                          href={`/produits/${product.id}`}
                          className="mo-cart-thumb"
                          onClick={closeCart}
                        >
                          <Image
                            src={product.image}
                            alt={product.imageAlt}
                            fill
                            sizes="72px"
                            style={{ objectFit: 'cover', objectPosition: '50% 15%' }}
                          />
                        </Link>
                        <div className="mo-cart-details">
                          <Link
                            href={`/produits/${product.id}`}
                            className="mo-cart-name"
                            onClick={closeCart}
                          >
                            {product.name}
                          </Link>
                          <p className="mo-cart-sub">
                            Taille : {size} · {formatPrice(product.price)}
                          </p>
                          <div className="mo-qty-controls">
                            <button
                              type="button"
                              aria-label="Diminuer la quantité"
                              onClick={() => updateQuantity(product.id, size, -1)}
                            >
                              −
                            </button>
                            <span>{quantity}</span>
                            <button
                              type="button"
                              aria-label="Augmenter la quantité"
                              onClick={() => updateQuantity(product.id, size, 1)}
                            >
                              +
                            </button>
                            <button
                              type="button"
                              className="mo-remove-item"
                              aria-label="Retirer cet article du panier"
                              title="Retirer du panier"
                              onClick={() => removeFromCart(product.id, size)}
                            >
                              <svg
                                width="16"
                                height="16"
                                viewBox="0 0 16 16"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                aria-hidden="true"
                              >
                                <path d="M2.5 4.5h11M6 4.5V3h4v1.5m2 0-.7 8H4.7l-.7-8m3 2.5v3m2-3v3" />
                              </svg>
                            </button>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>

                  {checkoutMode && (
                    <form className="mo-drawer-checkout" onSubmit={handleCartCheckout}>
                      <label>
                        Téléphone de contact
                        <input
                          type="tel"
                          placeholder="Ex : +225 07 00 00 00 00"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          required
                        />
                      </label>
                      <label>
                        Adresse / Quartier de livraison
                        <input
                          type="text"
                          placeholder="Ville, commune, repère"
                          value={address}
                          onChange={(e) => setAddress(e.target.value)}
                          required
                        />
                      </label>
                      <div className="mo-checkout-btns">
                        <button type="submit" className="mo-btn-sky">
                          Confirmer la commande
                        </button>
                        <button
                          type="button"
                          className="mo-btn-outline"
                          onClick={() => setCheckoutMode(false)}
                        >
                          Retour
                        </button>
                      </div>
                    </form>
                  )}
                </>
              )}
            </div>

            {cartItems.length > 0 && !orderNotice && (
              <div className="mo-drawer-footer">
                <div className="mo-drawer-total">
                  <span>Total à payer à la livraison</span>
                  <strong>{formatPrice(subtotal)}</strong>
                </div>
                {!checkoutMode && (
                  <button
                    type="button"
                    className="mo-btn-sky mo-btn-full"
                    onClick={() => setCheckoutMode(true)}
                  >
                    Commander tout de suite
                  </button>
                )}
              </div>
            )}
          </aside>
        </div>
      )}
    </>
  );
}
