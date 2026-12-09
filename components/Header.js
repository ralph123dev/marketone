'use client';

import { useLayoutEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import utilisateurIcon from '@/asstes/utilisateur.png';
import Logo from './Logo';
import { useCart } from './CartProvider';

const links = [
  ['Femmes', '/femmes'],
  ['Hommes', '/hommes'],
  ['Nouveautés', '/nouveautes'],
  ['Enfants', '/enfants'],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const pathname = usePathname();
  const router = useRouter();
  const { count, openCart, user } = useCart();

  useLayoutEffect(() => {
    return () => setOpen(false);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    const trimmed = query.trim();
    setOpen(false);
    if (!trimmed) {
      router.push('/recherche');
      return;
    }
    router.push(`/recherche?q=${encodeURIComponent(trimmed)}`);
  };

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" href="/" aria-label="Market One, accueil">
          <Logo height={45} />
        </Link>

        <nav
          className={`main-nav${open ? ' is-open' : ''}`}
          aria-label="Navigation principale"
        >
          {links.map(([label, href]) => (
            <Link
              href={href}
              key={label}
              className={pathname === href ? 'is-active' : undefined}
              onClick={() => setOpen(false)}
            >
              {label}
            </Link>
          ))}

          <div className="mobile-menu-actions">
            <button
              type="button"
              className="mobile-menu-action-btn"
              onClick={() => {
                setOpen(false);
                openCart();
              }}
            >
              <span>Panier</span>
              <span className="cart-count">{count}</span>
            </button>

            <a
              href="#contact"
              className="mobile-menu-action-link"
              onClick={() => setOpen(false)}
            >
              Contact
            </a>

            <Link
              href="/profil"
              className={`mobile-menu-action-link mobile-menu-profile${pathname === '/profil' ? ' is-active' : ''}`}
              onClick={() => setOpen(false)}
            >
              <Image
                src={utilisateurIcon}
                alt=""
                width={18}
                height={18}
                className="profile-icon-img"
              />
              <span>
                {user ? `${user.prenom} ${user.nom}` : 'Mon profil'}
              </span>
            </Link>
          </div>
        </nav>

        <form
          className="nav-search"
          role="search"
          onSubmit={handleSearch}
          aria-label="Rechercher un article"
        >
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Rechercher un article..."
            aria-label="Rechercher un article"
          />
          <button type="submit" aria-label="Lancer la recherche">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="7" />
              <line x1="20" y1="20" x2="16.65" y2="16.65" />
            </svg>
          </button>
        </form>

        <div className="header-actions">
          <button
            type="button"
            className="cart-link"
            aria-label={`Panier, ${count} article${count === 1 ? '' : 's'}`}
            onClick={openCart}
          >
            <svg
              width="17"
              height="17"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
            <span className="cart-label">Panier</span>
            <span className="cart-count">{count}</span>
          </button>

          <a href="#contact" className="contact-link">
            Contact
          </a>

          <Link
            href="/profil"
            className={`profile-link${pathname === '/profil' ? ' is-active' : ''}${user ? ' is-logged-in' : ''}`}
            aria-label={
              user
                ? `Profil de ${user.prenom} ${user.nom}`
                : 'Mon profil — Créer un compte ou se connecter'
            }
            title={
              user
                ? `Connecté : ${user.prenom} ${user.nom}`
                : 'Créer un compte / Mon profil'
            }
          >
            <Image
              src={utilisateurIcon}
              alt=""
              width={20}
              height={20}
              className="profile-icon-img"
            />
            {user && (
              <span className="profile-status-dot" aria-hidden="true" />
            )}
          </Link>
        </div>

        <button
          className="menu-toggle"
          type="button"
          aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
