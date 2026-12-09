import { Suspense } from 'react';
import Link from 'next/link';
import SearchClient from '@/components/SearchClient';
import SiteShell from '@/components/SiteShell';

export const metadata = {
  title: 'Rechercher — Market One',
  description: 'Recherchez parmi tous les articles Market One.',
};

export default function RecherchePage() {
  return (
    <SiteShell>
      <section className="mo-page-hero page-width">
        <nav className="mo-breadcrumb" aria-label="Fil d’Ariane">
          <Link href="/">Accueil</Link>
          <span aria-hidden="true">/</span>
          <span>Recherche</span>
        </nav>
        <p className="eyebrow">CATALOGUE MARKET ONE</p>
        <h1>Rechercher un article</h1>
      </section>

      <Suspense
        fallback={
          <div className="page-width mo-catalog-section">
            <p className="mo-muted-empty">Chargement de la recherche...</p>
          </div>
        }
      >
        <SearchClient />
      </Suspense>
    </SiteShell>
  );
}
