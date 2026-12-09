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
      ['Paiement à la livraison', '/#engagements'],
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
          <p className="footer-delivery-badge">
            <span aria-hidden="true">✓</span> Paiement à la livraison
          </p>
          <div className="social-links" aria-label="Réseaux sociaux">
            <a
              href="#contact"
              className="social-icon-link"
              aria-label="Facebook"
              title="Facebook"
            >
              <svg
                width="26"
                height="26"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="11" fill="#1877F2" />
                <path
                  d="M13.5 19v-6h2l.3-2.3h-2.3V9.2c0-.7.2-1.2 1.2-1.2H16V6c-.2 0-1-.1-1.9-.1-1.9 0-3.2 1.1-3.2 3.3v1.5H8.8V13h2.1v6h2.6z"
                  fill="#ffffff"
                />
              </svg>
              <span>Facebook</span>
            </a>
            <a
              href="#contact"
              className="social-icon-link"
              aria-label="WhatsApp"
              title="WhatsApp"
            >
              <svg
                width="26"
                height="26"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="11" fill="#25D366" />
                <path
                  d="M17.2 14.3c-.3-.2-1.6-.8-1.9-.9-.3-.1-.5-.2-.7.1-.2.3-.7.9-.9 1.1-.2.2-.3.2-.6.1-.3-.2-1.2-.4-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.4.1-.6.1-.1.3-.3.4-.5.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5-.1-.2-.7-1.6-.9-2.2-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4s1 2.8 1.2 3c.2.2 2 3.1 4.9 4.3.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.6-.1 1.6-.7 1.9-1.3.2-.6.2-1.2.2-1.3-.1-.1-.3-.2-.6-.4z"
                  fill="#ffffff"
                />
              </svg>
              <span>WhatsApp</span>
            </a>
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
          <span>
            © 2026 Market One. Tous droits réservés. · Paiement à la livraison
          </span>
          <span className="subfooter-credits">
            <a
              href="https://www.flaticon.com/fr/icones-gratuites/facebook"
              title="facebook icônes"
              target="_blank"
              rel="noopener noreferrer"
            >
              
            </a>
            {/* {' Créer par Ralph Développeur —  https://ralph-developpeur.site'} */}
            <a
              href="https://www.flaticon.com/fr/icones-gratuites/whatsapp"
              title="whatsapp icônes"
              target="_blank"
              rel="noopener noreferrer"
            >
              
            </a>
          </span>
        </div>
      </div>
    </>
  );
}
