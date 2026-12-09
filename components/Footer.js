import Link from 'next/link';
import Logo from './Logo';

const cols = [
  [
    'La boutique',
    [
      ['Femmes', '/femmes'],
      ['Hommes', '/hommes'],
      ['Nouveautés', '/nouveautes'],
      ['Enfants', '/enfants'],
    ],
  ],
  [
    'Market One',
    [
      ['Produits demandés', '/#produits-populaires'],
      ['Nos engagements', '/#engagements'],
      ['Avis clients', '/#avis'],
      ['Mon profil', '/profil'],
    ],
  ],
  [
    'Besoin d’aide ?',
    [
      ['Livraison & paiement', '/#engagements'],
      ['Rechercher un article', '/recherche'],
      ['Nous contacter', '#contact'],
    ],
  ],
];

export default function Footer() {
  return (
    <>
      <footer className="site-footer page-width" id="contact">
        <div className="footer-brand">
          <Link className="brand" href="/" aria-label="Market One, accueil">
            <Logo height={45} />
          </Link>
          <p>
            Votre marché en un clic. Des tenues et pièces choisies avec soin,
            livrées où vous êtes.
          </p>
          <div className="social-links">
            <a href="#contact">Instagram</a>
            <a href="#contact">Facebook</a>
          </div>
        </div>
        {cols.map(([title, links]) => (
          <nav className="footer-column" key={title} aria-label={title}>
            <h2>{title}</h2>
            <ul>
              {links.map(([label, href]) => (
                <li key={label}>
                  <Link href={href}>{label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </footer>
      <div className="subfooter">
        <div className="subfooter-inner">
          <span>© 2026 Market One. Tous droits réservés.</span>
          <span>Conçu pour avancer avec vous.</span>
        </div>
      </div>
    </>
  );
}
