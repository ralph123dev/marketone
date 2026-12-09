import Link from 'next/link';
import ProductCard from '@/components/ProductCard';
import SiteShell from '@/components/SiteShell';
import { menProducts } from '@/data/products';

export const metadata = {
  title: 'Hommes — Market One',
  description: 'Découvrez toute la collection Hommes sur Market One.',
};

export default function HommesPage() {
  return (
    <SiteShell>
      <section className="mo-page-hero page-width">
        <nav className="mo-breadcrumb" aria-label="Fil d’Ariane">
          <Link href="/">Accueil</Link>
          <span aria-hidden="true">/</span>
          <span>Hommes</span>
        </nav>
        <p className="eyebrow">COLLECTION HOMMES</p>
        <h1>Allure &amp; distinction</h1>
        <p className="mo-page-lead">
          Costumes croisés, smokings de cérémonie et ensembles tuniques brodés. (
          {menProducts.length} articles)
        </p>
      </section>

      <section className="mo-catalog-section page-width">
        <div className="product-grid">
          {menProducts.map((product, idx) => (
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
