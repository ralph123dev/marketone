import Link from 'next/link';
import ProductCard from '@/components/ProductCard';
import SiteShell from '@/components/SiteShell';
import { womenProducts } from '@/data/products';

export const metadata = {
  title: 'Femmes — Market One',
  description: 'Découvrez toute la collection Femmes sur Market One.',
};

export default function FemmesPage() {
  return (
    <SiteShell>
      <section className="mo-page-hero page-width">
        <nav className="mo-breadcrumb" aria-label="Fil d’Ariane">
          <Link href="/">Accueil</Link>
          <span aria-hidden="true">/</span>
          <span>Femmes</span>
        </nav>
        <p className="eyebrow">COLLECTION FEMMES</p>
        <h1>Élégance au féminin</h1>
        <p className="mo-page-lead">
          Tailleurs structurés, ensembles fluides et pièces de cérémonie choisis
          avec soin. ({womenProducts.length} articles)
        </p>
      </section>

      <section className="mo-catalog-section page-width">
        <div className="product-grid">
          {womenProducts.map((product, idx) => (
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
