import Image from "next/image";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import ProductCard from "@/components/ProductCard";
import { bestSellers, newArrivals } from "@/data/products";
import shoePhoto from "@/src/assets/IMG_6946_6ddfc8ff-f70e-47b7-afda-2ec8d14ed064.avif";
import aboutPhoto from "@/asstes/produits/elegan.jpeg";

const steps = [
  ["01", "Choisissez", "Parcourez une sélection pensée pour chaque journée."],
  ["02", "Commandez", "Validez votre panier en quelques instants."],
  ["03", "On prépare", "Votre paire est vérifiée et soigneusement emballée."],
  ["04", "Vous recevez", "Suivez votre livraison jusqu’à votre porte."],
];

const reviews = [
  ["Nadia M.", "Les chaussures sont encore plus belles en vrai. Livraison rapide et suivi impeccable."],
  ["Samuel T.", "Enfin une boutique en ligne simple. La paire est confortable et la taille parfaite."],
  ["Clara F.", "Très belle qualité, commande reçue sans souci. Je repasserai commande."],
];

function SectionHeading({ eyebrow, title, action }: { eyebrow: string; title: string; action?: string }) {
  return (
    <div className="section-heading">
      <div><p className="eyebrow">{eyebrow}</p><h2>{title}</h2></div>
      {action ? <a className="text-link" href="#nouveautes">{action}<span aria-hidden="true"> ↗</span></a> : null}
    </div>
  );
}

export default function Home() {
  return (
    <main>
      <div className="shipping-note">Paiement a la livraison</div>
      <Header />
      <section className="hero" id="accueil" aria-labelledby="hero-title">
        <Image className="hero-photo" src={shoePhoto} alt="Deux paires de chaussures Market One posées au soleil" fill priority sizes="100vw" />
        <div className="hero-shade" />
        <div className="hero-content">
          <p className="hero-kicker"><span /> COLLECTION 2026 · NOUVELLE SAISON</p>
          <h1 id="hero-title">Le style qui<br />avance avec vous.</h1>
          <p className="hero-description">Votre marcher en un click.</p>
          <div className="hero-actions"><a className="button button-light" href="#meilleures-ventes">Découvrir la collection <span aria-hidden="true">↗</span></a><a className="hero-secondary" href="#histoire">Notre histoire</a></div>
        </div>
        <div className="hero-index"><span>01</span> / 03 <span className="hero-index-rule" /></div>
      </section>
      <section className="trust-strip" aria-label="Nos engagements">
        <span className="trust-label">LE BON CHOIX, CHAQUE JOUR</span><span>Style <i>·</i> Confort</span><span>Qualité <i>·</i> Durabilité</span><span>Livraison <i>·</i> Confiance</span>
      </section>
      <section className="about-section page-width" id="histoire">
        <div className="about-image-wrap"><Image src={aboutPhoto} alt="Produit sélectionné par Market One" fill sizes="(max-width: 760px) 100vw, 48vw" className="about-image" /><span className="image-note">SÉLECTIONNÉ AVEC SOIN <span>—</span> 2026</span></div>
        <div className="about-copy">
          <h2>Produils les plus demander</h2>
          <p>Découvrez une sélection de produits pratiques et faciles à vivre, choisis pour répondre à vos besoins du quotidien.</p>
          <a href="#engagements" className="text-link">En savoir plus <span aria-hidden="true">↗</span></a>
          <div className="about-stats"><div><strong>100%</strong><span>sélection soignée</span></div><div><strong>1 clic</strong><span>pour trouver sa paire</span></div></div>
        </div>
      </section>
      <section className="process-section" id="engagements">
        <div className="page-width">
          <div className="process-intro"><div><p className="eyebrow">SIMPLE, DU DÉBUT À LA FIN</p><h2>Votre prochaine paire<br />est tout près.</h2></div></div>
          <div className="process-grid">{steps.map(([number, title, description]) => <article className="process-step" key={number}><span className="step-number">{number}</span><h3>{title}</h3><p>{description}</p></article>)}</div>
        </div>
      </section>
      <section className="product-section page-width" id="meilleures-ventes">
        <SectionHeading eyebrow="LES INCONTOURNABLES" title="Quelques produits" action="Voir toute la collection" />
        <div className="product-grid">{bestSellers.map((product) => <ProductCard key={product.id} product={product} />)}</div>
      </section>
      <section className="category-section" aria-label="Collections">
        <a className="category-tile category-women" id="femmes" href="#nouveautes"><Image src={shoePhoto} alt="Chaussure en cuir brun" fill sizes="(max-width: 700px) 100vw, 50vw" className="category-image category-image-left" /><span className="category-shade" /><span className="category-content"><small>À CHACUN SON STYLE</small><strong>Pour elle</strong><span>Explorer la sélection ↗</span></span></a>
        <a className="category-tile category-men" id="hommes" href="#nouveautes"><Image src={shoePhoto} alt="Chaussure bleu nuit" fill sizes="(max-width: 700px) 100vw, 50vw" className="category-image category-image-right" /><span className="category-shade" /><span className="category-content"><small>À CHACUN SON STYLE</small><strong>Pour lui</strong><span>Explorer la sélection ↗</span></span></a>
      </section>
      <section className="product-section page-width" id="nouveautes">
        <SectionHeading eyebrow="FRAÎCHEMENT ARRIVÉES" title="Les nouveautés" action="Tout voir" />
        <div className="product-grid">{newArrivals.map((product) => <ProductCard key={product.id} product={product} />)}</div>
      </section>
      <section className="values-section">
        <div className="values-photo"><Image src={shoePhoto} alt="Chaussures choisies pour durer" fill sizes="(max-width: 760px) 100vw, 50vw" className="values-image" /></div>
        <div className="values-copy"><p className="eyebrow">MIEUX CHOISIR, MIEUX AVANCER</p><h2>Le confort n’est<br />jamais un détail.</h2>
          <p>Nous croyons aux belles matières, aux bons choix et aux objets qui nous accompagnent longtemps. Chaque paire est sélectionnée pour son style autant que pour le plaisir de la porter.</p>
          <a href="#meilleures-ventes" className="button button-dark">Trouver ma paire <span aria-hidden="true">↗</span></a>
          <div className="values-points"><span>01 <b>Confort au quotidien</b></span><span>02 <b>Qualité vérifiée</b></span><span>03 <b>Style sans compromis</b></span></div>
        </div>
      </section>
      <section className="reviews-section page-width" id="avis">
        <div className="reviews-title"><p className="eyebrow">ILS NOUS FONT CONFIANCE</p><h2>Leurs mots,<br />notre plus belle récompense.</h2><p className="review-score"><span>★★★★★</span> 4,8 / 5 <small>sur 1 800 avis</small></p></div>
        <div className="review-grid">{reviews.map(([name, quote]) => <figure className="review" key={name}><div className="review-stars" aria-label="5 étoiles">★★★★★</div><blockquote>“{quote}”</blockquote><figcaption><span className="review-avatar">{name.charAt(0)}</span><span>{name}<small>Achat vérifié</small></span></figcaption></figure>)}</div>
      </section>
      <section className="closing-banner">
        <Image src={shoePhoto} alt="Une paire prête à vous accompagner" fill sizes="100vw" className="closing-image" /><div className="closing-shade" />
        <div className="closing-content"><p className="eyebrow">VOTRE PROCHAINE HISTOIRE COMMENCE ICI</p><h2>Prêt à prendre<br />la bonne direction ?</h2><a className="button button-light" href="#meilleures-ventes">Voir les chaussures <span aria-hidden="true">↗</span></a></div>
      </section>
      <div className="benefits-row page-width"><div><span className="benefit-icon">01</span><strong>Paiement sécurisé</strong><small>Vos achats en toute confiance</small></div><div><span className="benefit-icon">02</span><strong>Livraison suivie</strong><small>Votre commande, pas à pas</small></div><div><span className="benefit-icon">03</span><strong>À votre écoute</strong><small>Un service client disponible</small></div></div>
      <Footer />
    </main>
  );
}