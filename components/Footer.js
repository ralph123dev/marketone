import Logo from './Logo';

const cols = [
  ['La boutique', [['Pour elle', '#femmes'], ['Pour lui', '#hommes'], ['Meilleures ventes', '#meilleures-ventes'], ['Nouveautés', '#nouveautes']]],
  ['Market One', [['Notre histoire', '#histoire'], ['Nos engagements', '#engagements'], ['Avis clients', '#avis']]],
  ['Besoin d’aide ?', [['Livraison & retours', '#contact'], ['Questions fréquentes', '#contact'], ['Nous contacter', '#contact']]],
];

export default function Footer() {
  return (
    <>
      <footer className="site-footer page-width" id="contact">
        <div className="footer-brand">
          <a className="brand" href="#accueil" aria-label="Market One, accueil"><Logo height={45} /></a>
          <p>Votre marché en un clic. Des chaussures choisies avec soin, livrées où vous êtes.</p>
          <div className="social-links"><a href="#contact">Instagram</a><a href="#contact">Facebook</a></div>
        </div>
        {cols.map(([title, links]) => (
          <nav className="footer-column" key={title} aria-label={title}>
            <h2>{title}</h2><ul>{links.map(([label, href]) => <li key={label}><a href={href}>{label}</a></li>)}</ul>
          </nav>
        ))}
      </footer>
      <div className="subfooter"><div className="subfooter-inner"><span>© 2026 Market One. Tous droits réservés.</span><span>Conçu pour avancer avec vous.</span></div></div>
    </>
  );
}
