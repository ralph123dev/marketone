'use client';
import { useState } from 'react';
import Logo from './Logo';
import { useCart } from './CartProvider';

const links = [['Femmes', '#femmes'], ['Hommes', '#hommes'], ['Chaussures', '#meilleures-ventes'], ['Nouveautés', '#nouveautes'], ['Notre histoire', '#histoire']];

export default function Header() {
  const [open, setOpen] = useState(false);
  const { count } = useCart();

  return (
    <header className="site-header">
      <div className="header-inner">
        <a className="brand" href="#accueil" aria-label="Market One, accueil"><Logo height={45} /></a>
        <nav className={`main-nav${open ? ' is-open' : ''}`} aria-label="Navigation principale">
          {links.map(([label, href]) => <a href={href} key={label} onClick={() => setOpen(false)}>{label}</a>)}
        </nav>
        <div className="header-actions">
          <a className="cart-link" href="#meilleures-ventes" aria-label={`Panier, ${count} article${count === 1 ? '' : 's'}`}><span>Panier</span><span className="cart-count">{count}</span></a>
          <a href="#contact">Contact</a>
        </div>
        <button className="menu-toggle" type="button" aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'} aria-expanded={open} onClick={() => setOpen(!open)}><span /><span /></button>
      </div>
    </header>
  );
}
