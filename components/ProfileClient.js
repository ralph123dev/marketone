'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { formatPrice } from '@/data/products';
import { useCart } from './CartProvider';

function ProfileFormInner({ initialMode, safeRedirect }) {
  const router = useRouter();
  const {
    user,
    accounts,
    hydrated,
    registerProfile,
    loginWithEmail,
    logout,
    orders,
  } = useCart();

  const [tab, setTab] = useState(initialMode === 'login' ? 'login' : 'register');
  const [nom, setNom] = useState('');
  const [prenom, setPrenom] = useState('');
  const [email, setEmail] = useState('');
  const [loginEmail, setLoginEmail] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const [editing, setEditing] = useState(false);
  const [editNom, setEditNom] = useState('');
  const [editPrenom, setEditPrenom] = useState('');
  const [editEmail, setEditEmail] = useState('');

  const handleRegister = (e) => {
    e.preventDefault();
    setError('');
    const res = registerProfile({ nom, prenom, email });
    if (!res.ok) {
      setError(res.error);
      return;
    }
    setSuccess(
      'Votre profil a été enregistré avec succès ! Vous pouvez maintenant commenter tous les articles.',
    );
    if (safeRedirect) {
      router.push(safeRedirect);
    }
  };

  const handleLogin = (e) => {
    e.preventDefault();
    setError('');
    const res = loginWithEmail(loginEmail);
    if (!res.ok) {
      setError(res.error);
      return;
    }
    setSuccess('Connexion réussie !');
    if (safeRedirect) {
      router.push(safeRedirect);
    }
  };

  const handleQuickAccountLogin = (accEmail) => {
    setError('');
    const res = loginWithEmail(accEmail);
    if (res.ok && safeRedirect) {
      router.push(safeRedirect);
    }
  };

  const handleStartEdit = () => {
    if (!user) return;
    setEditNom(user.nom || '');
    setEditPrenom(user.prenom || '');
    setEditEmail(user.email || '');
    setError('');
    setEditing(true);
  };

  const handleUpdateProfile = (e) => {
    e.preventDefault();
    setError('');
    const res = registerProfile({
      nom: editNom,
      prenom: editPrenom,
      email: editEmail,
    });
    if (!res.ok) {
      setError(res.error);
      return;
    }
    setEditing(false);
    setSuccess('Vos informations ont été mises à jour.');
  };

  if (!hydrated) {
    return (
      <section className="mo-profile-section page-width">
        <div className="mo-profile-card">
          <p className="mo-muted-empty">Chargement de votre espace profil...</p>
        </div>
      </section>
    );
  }

  if (user) {
    return (
      <section className="mo-profile-section page-width">
        <div className="mo-profile-card">
          <div className="mo-profile-header">
            <div className="mo-profile-avatar" aria-hidden="true">
              {(user.prenom?.[0] || '').toUpperCase()}
              {(user.nom?.[0] || '').toUpperCase()}
            </div>
            <div>
              <p className="eyebrow">COMPTE CONNECTÉ</p>
              <h1>
                {user.prenom} {user.nom}
              </h1>
              <p className="mo-profile-email">{user.email}</p>
            </div>
          </div>

          {success && <p className="mo-form-success">{success}</p>}

          {editing ? (
            <form className="mo-auth-form" onSubmit={handleUpdateProfile}>
              <div className="mo-form-row">
                <label>
                  Nom
                  <input
                    type="text"
                    value={editNom}
                    onChange={(e) => setEditNom(e.target.value)}
                    required
                  />
                </label>
                <label>
                  Prénom
                  <input
                    type="text"
                    value={editPrenom}
                    onChange={(e) => setEditPrenom(e.target.value)}
                    required
                  />
                </label>
              </div>
              <label>
                Adresse email
                <input
                  type="email"
                  value={editEmail}
                  onChange={(e) => setEditEmail(e.target.value)}
                  required
                />
              </label>
              {error && <p className="mo-form-error">{error}</p>}
              <div className="mo-profile-actions">
                <button type="submit" className="button button-dark">
                  Enregistrer les modifications
                </button>
                <button
                  type="button"
                  className="mo-btn-outline"
                  onClick={() => {
                    setEditing(false);
                    setError('');
                  }}
                >
                  Annuler
                </button>
              </div>
            </form>
          ) : (
            <div className="mo-profile-details">
              <div className="mo-info-grid">
                <div>
                  <span>Nom</span>
                  <strong>{user.nom}</strong>
                </div>
                <div>
                  <span>Prénom</span>
                  <strong>{user.prenom}</strong>
                </div>
                <div>
                  <span>Adresse email</span>
                  <strong>{user.email}</strong>
                </div>
              </div>

              <div className="mo-profile-actions">
                <button
                  type="button"
                  className="button button-dark"
                  onClick={handleStartEdit}
                >
                  Modifier mes informations
                </button>
                <button
                  type="button"
                  className="mo-btn-outline"
                  onClick={() => {
                    setSuccess('');
                    logout();
                  }}
                >
                  Se déconnecter
                </button>
                <Link href="/femmes" className="mo-btn-outline">
                  Parcourir la boutique
                </Link>
              </div>
            </div>
          )}

          {orders.length > 0 && (
            <div className="mo-orders-box">
              <h2>Mes commandes récentes</h2>
              <ul>
                {orders.map((ord) => (
                  <li key={ord.id} className="mo-order-item">
                    <div>
                      <strong>{ord.id}</strong>
                      <span>
                        {ord.date} · {ord.items?.length || 1} article(s)
                      </span>
                    </div>
                    <strong>{formatPrice(ord.total)}</strong>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>
    );
  }

  return (
    <section className="mo-profile-section page-width">
      <div className="mo-profile-card">
        <p className="eyebrow">ESPACE CLIENT</p>
        <h1>
          {tab === 'register'
            ? 'Créer votre profil'
            : 'Se connecter à votre compte'}
        </h1>
        <p className="mo-page-lead">
          {tab === 'register'
            ? 'Renseignez votre nom, prénom et adresse email pour commenter les articles et suivre vos commandes.'
            : 'Entrez votre adresse email pour retrouver votre profil enregistré.'}
        </p>

        <div className="mo-auth-tabs" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'register'}
            className={tab === 'register' ? 'is-active' : undefined}
            onClick={() => {
              setTab('register');
              setError('');
            }}
          >
            Créer un compte
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'login'}
            className={tab === 'login' ? 'is-active' : undefined}
            onClick={() => {
              setTab('login');
              setError('');
            }}
          >
            Se connecter
          </button>
        </div>

        {tab === 'register' ? (
          <form className="mo-auth-form" onSubmit={handleRegister}>
            <div className="mo-form-row">
              <label>
                Nom
                <input
                  type="text"
                  name="nom"
                  placeholder="Votre nom"
                  value={nom}
                  onChange={(e) => setNom(e.target.value)}
                  required
                />
              </label>
              <label>
                Prénom
                <input
                  type="text"
                  name="prenom"
                  placeholder="Votre prénom"
                  value={prenom}
                  onChange={(e) => setPrenom(e.target.value)}
                  required
                />
              </label>
            </div>

            <label>
              Adresse email
              <input
                type="email"
                name="email"
                placeholder="exemple@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </label>

            {error && <p className="mo-form-error">{error}</p>}

            <button type="submit" className="button button-dark">
              Enregistrer mon profil
            </button>
          </form>
        ) : (
          <form className="mo-auth-form" onSubmit={handleLogin}>
            <label>
              Adresse email
              <input
                type="email"
                name="loginEmail"
                placeholder="Votre adresse email"
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                required
              />
            </label>

            {error && (
              <div className="mo-form-error-box">
                <p className="mo-form-error">{error}</p>
                <button
                  type="button"
                  className="mo-inline-switch"
                  onClick={() => {
                    setEmail(loginEmail);
                    setTab('register');
                    setError('');
                  }}
                >
                  Créer un compte avec cet email →
                </button>
              </div>
            )}

            <button type="submit" className="button button-dark">
              Se connecter
            </button>

            {accounts.length > 0 && (
              <div className="mo-saved-accounts">
                <p>Comptes enregistrés sur cet appareil :</p>
                <div className="mo-account-chips">
                  {accounts.map((acc) => (
                    <button
                      type="button"
                      key={acc.email}
                      className="mo-account-chip"
                      onClick={() => handleQuickAccountLogin(acc.email)}
                    >
                      {acc.prenom} {acc.nom} ({acc.email})
                    </button>
                  ))}
                </div>
              </div>
            )}
          </form>
        )}
      </div>
    </section>
  );
}

export default function ProfileClient() {
  const searchParams = useSearchParams();
  const modeParam = searchParams.get('mode') || 'register';
  const redirectParam = searchParams.get('redirect');
  const safeRedirect =
    redirectParam && redirectParam.startsWith('/') ? redirectParam : '';

  return (
    <ProfileFormInner
      key={modeParam}
      initialMode={modeParam}
      safeRedirect={safeRedirect}
    />
  );
}
