import Link from 'next/link';
import ProductCard from '@/components/ProductCard';
import SiteShell from '@/components/SiteShell';
import { newArrivals } from '@/data/products';

export const metadata = {
  title: 'Nouveautés — Market One',
  description: 'Découvrez les dernières nouveautés Market One.',
};

export default function NouveautesPage() {
  return (
    <SiteShell>
      <section className="mo-page-hero page-width">
        <nav className="mo-breadcrumb" aria-label="Fil d’Ariane">
          <Link href="/">Accueil</Link>
          <span aria-hidden="true">/</span>
          <span>Nouveautés</span>
        </nav>
        <p className="eyebrow">FRAÎCHEMENT ARRIVÉES</p>
        <h1>Les nouveautés</h1>
        <p className="mo-page-lead">
          Nos dernières pièces ajoutées à la boutique pour renouveler votre
          style. ({newArrivals.length} articles)
        </p>
      </section>

      <section className="mo-catalog-section page-width">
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
    </SiteShell>
  );
}
