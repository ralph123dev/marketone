import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import ProductCard from "@/components/ProductCard";
import Reveal from "@/components/Reveal";
import {
  bestSellers,
  menProducts,
  newArrivals,
  womenProducts,
} from "@/data/products";
import shoePhoto from "@/src/assets/IMG_6946_6ddfc8ff-f70e-47b7-afda-2ec8d14ed064.avif";
import aboutPhoto from "@/asstes/produits/elegan.jpeg";

const steps = [
  ["01", "Choisissez", "Parcourez une sélection pensée pour chaque journée."],
  ["02", "Commandez", "Validez votre panier en quelques instants."],
  ["03", "On prépare", "Votre article est vérifié et soigneusement emballé."],
  ["04", "Vous recevez", "Suivez votre livraison jusqu’à votre porte."],
];

const reviews = [
  [
    "Nadia M.",
    "Les tenues sont encore plus belles en vrai. Livraison rapide et suivi impeccable.",
  ],
  [
    "Samuel T.",
    "Enfin une boutique en ligne simple. La coupe est impeccable et la taille parfaite.",
  ],
  [
    "Clara F.",
    "Très belle qualité, commande reçue sans souci. Je repasserai commande.",
  ],
];

function SectionHeading({
  eyebrow,
  title,
  action,
  href = "#nouveautes",
}: {
  eyebrow: string;
  title: string;
  action?: string;
  href?: string;
}) {
  return (
    <div className="section-heading">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
      </div>
      {action ? (
        <Link className="text-link" href={href}>
          {action}
          <span aria-hidden="true"> ↗</span>
        </Link>
      ) : null}
    </div>
  );
}

export default function Home() {
  const featuredWomen = womenProducts[0];
  const featuredMen = menProducts[4];

  return (
    <main>
      <div className="shipping-note">Paiement à la livraison</div>
      <Suspense fallback={<div className="header-fallback" />}>
        <Header />
      </Suspense>

      <section className="hero" id="accueil" aria-labelledby="hero-title">
        <Image
          className="hero-photo"
          src={shoePhoto}
          alt="Collection Market One prête pour la saison"
          fill
          priority
          sizes="100vw"
        />
        <div className="hero-shade" />
        <div className="hero-content">
          <p className="hero-kicker">
            <span /> COLLECTION 2026 · NOUVELLE SAISON
          </p>
          <h1 id="hero-title">
            Le style qui
            <br />
            avance avec vous.
          </h1>
          <p className="hero-description">Votre marché en un clic.</p>
          <div className="hero-actions">
            <a className="button button-light" href="#meilleures-ventes">
              Découvrir la collection <span aria-hidden="true">↗</span>
            </a>
            <a className="hero-secondary" href="#produits-populaires">
              Les plus demandés
            </a>
          </div>
        </div>
        <div className="hero-index">
          <span>01</span> / 03 <span className="hero-index-rule" />
        </div>
      </section>

      <section className="trust-strip" aria-label="Nos engagements">
        <span className="trust-label">LE BON CHOIX, CHAQUE JOUR</span>
        <span>
          Style <i>·</i> Confort
        </span>
        <span>
          Qualité <i>·</i> Durabilité
        </span>
        <span>
          Livraison <i>·</i> Confiance
        </span>
      </section>

      <section className="about-section page-width" id="produits-populaires">
        <Reveal>
          <Link
            href="/produits/8"
            className="about-image-wrap"
            aria-label="Voir le Costume Moderne Gris Clair"
          >
            <Image
              src={aboutPhoto}
              alt="Costume Moderne Gris Clair sélectionné par Market One"
              fill
              sizes="(max-width: 760px) 100vw, 48vw"
              className="about-image"
            />
            <span className="image-note">
              SÉLECTIONNÉ AVEC SOIN <span>—</span> 2026
            </span>
          </Link>
        </Reveal>
        <Reveal className="about-copy" delay={100}>
          <h2>Produits les plus demandés</h2>
          <p>
            Découvrez une sélection de pièces élégantes et faciles à vivre,
            choisies pour répondre à vos envies et besoins du quotidien.
          </p>
          <Link href="/produits/8" className="text-link">
            Voir cet article <span aria-hidden="true">↗</span>
          </Link>
          <div className="about-stats">
            <div>
              <strong>100%</strong>
              <span>sélection soignée</span>
            </div>
            <div>
              <strong>1 clic</strong>
              <span>pour commander</span>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="process-section" id="engagements">
        <div className="page-width">
          <Reveal className="process-intro">
            <div>
              <p className="eyebrow">SIMPLE, DU DÉBUT À LA FIN</p>
              <h2>
                Votre prochain coup de cœur
                <br />
                est tout près.
              </h2>
            </div>
          </Reveal>
          <div className="process-grid">
            {steps.map(([number, title, description], idx) => (
              <Reveal
                as="article"
                className="process-step"
                key={number}
                delay={idx * 75}
              >
                <span className="step-number">{number}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="product-section page-width" id="meilleures-ventes">
        <SectionHeading
          eyebrow="LES INCONTOURNABLES"
          title="Quelques produits"
          action="Voir toute la collection"
          href="/recherche"
        />
        <div className="product-grid">
          {bestSellers.map((product, idx) => (
            <ProductCard
              key={product.id}
              product={product}
              hasGradient={idx < 3}
              index={idx}
            />
          ))}
        </div>
      </section>

      <section className="category-section" aria-label="Collections">
        <Link className="category-tile category-women" id="femmes" href="/femmes">
          <Image
            src={featuredWomen.image}
            alt="Collection Femmes Market One"
            fill
            sizes="(max-width: 700px) 100vw, 50vw"
            className="category-image category-image-women"
          />
          <span className="category-shade" />
          <span className="category-content">
            <small>À CHACUN SON STYLE</small>
            <strong>Femmes</strong>
            <span>Explorer la sélection ↗</span>
          </span>
        </Link>
        <Link className="category-tile category-men" id="hommes" href="/hommes">
          <Image
            src={featuredMen.image}
            alt="Collection Hommes Market One"
            fill
            sizes="(max-width: 700px) 100vw, 50vw"
            className="category-image category-image-men"
          />
          <span className="category-shade" />
          <span className="category-content">
            <small>À CHACUN SON STYLE</small>
            <strong>Hommes</strong>
            <span>Explorer la sélection ↗</span>
          </span>
        </Link>
      </section>

      <section className="product-section page-width" id="nouveautes">
        <SectionHeading
          eyebrow="FRAÎCHEMENT ARRIVÉES"
          title="Les nouveautés"
          action="Tout voir"
          href="/nouveautes"
        />
        <div className="product-grid">
          {newArrivals.map((product, idx) => (
            <ProductCard
              key={product.id}
              product={product}
              hasGradient={idx < 3}
              index={idx}
            />
          ))}
        </div>
      </section>

      <section className="values-section">
        <div className="values-photo">
          <Image
            src={shoePhoto}
            alt="Articles choisis pour durer"
            fill
            sizes="(max-width: 760px) 100vw, 50vw"
            className="values-image"
          />
        </div>
        <div className="values-copy">
          <p className="eyebrow">MIEUX CHOISIR, MIEUX AVANCER</p>
          <h2>
            Le confort n’est
            <br />
            jamais un détail.
          </h2>
          <p>
            Nous croyons aux belles matières, aux bons choix et aux pièces qui
            vous accompagnent longtemps. Chaque article est sélectionné pour son
            style autant que pour le plaisir de le porter.
          </p>
          <a href="#meilleures-ventes" className="button button-dark">
            Explorer les articles <span aria-hidden="true">↗</span>
          </a>
          <div className="values-points">
            <span>
              01 <b>Confort au quotidien</b>
            </span>
            <span>
              02 <b>Qualité vérifiée</b>
            </span>
            <span>
              03 <b>Style sans compromis</b>
            </span>
          </div>
        </div>
      </section>

      <section className="reviews-section page-width" id="avis">
        <div className="reviews-title">
          <p className="eyebrow">ILS NOUS FONT CONFIANCE</p>
          <h2>
            Leurs mots,
            <br />
            notre plus belle récompense.
          </h2>
          <p className="review-score">
            <span>★★★★★</span> 4,8 / 5 <small>sur 1 800 avis</small>
          </p>
        </div>
        <div className="review-grid">
          {reviews.map(([name, quote]) => (
            <figure className="review" key={name}>
              <div className="review-stars" aria-label="5 étoiles">
                ★★★★★
              </div>
              <blockquote>“{quote}”</blockquote>
              <figcaption>
                <span className="review-avatar">{name.charAt(0)}</span>
                <span>
                  {name}
                  <small>Achat vérifié</small>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="closing-banner">
        <Image
          src={shoePhoto}
          alt="Des pièces prêtes à vous accompagner"
          fill
          sizes="100vw"
          className="closing-image"
        />
        <div className="closing-shade" />
        <div className="closing-content">
          <p className="eyebrow">VOTRE PROCHAINE HISTOIRE COMMENCE ICI</p>
          <h2>
            Prêt à prendre
            <br />
            la bonne direction ?
          </h2>
          <Link className="button button-light" href="/nouveautes">
            Découvrir les nouveautés <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>

      <div className="benefits-row page-width">
        <div>
          <span className="benefit-icon">01</span>
          <strong>Paiement sécurisé</strong>
          <small>Vos achats en toute confiance</small>
        </div>
        <div>
          <span className="benefit-icon">02</span>
          <strong>Livraison suivie</strong>
          <small>Votre commande, pas à pas</small>
        </div>
        <div>
          <span className="benefit-icon">03</span>
          <strong>À votre écoute</strong>
          <small>Un service client disponible</small>
        </div>
      </div>

      <Footer />
    </main>
  );
}
