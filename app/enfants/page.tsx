import Link from 'next/link';
import SiteShell from '@/components/SiteShell';

export const metadata = {
  title: 'Enfants — Market One',
  description: 'Collection Enfants sur Market One.',
};

export default function EnfantsPage() {
  return (
    <SiteShell>
      <section className="mo-page-hero page-width">
        <nav className="mo-breadcrumb" aria-label="Fil d’Ariane">
          <Link href="/">Accueil</Link>
          <span aria-hidden="true">/</span>
          <span>Enfants</span>
        </nav>
        <p className="eyebrow">COLLECTION ENFANTS</p>
        <h1>Enfants</h1>
      </section>

      <section className="mo-empty-section page-width">
        <div className="mo-empty-card">
          <p className="mo-empty-title">Pas d&apos;article pour le moment</p>
          <p className="mo-empty-sub">
            Notre sélection pour enfants sera bientôt disponible. En attendant,
            découvrez nos collections Femmes, Hommes et Nouveautés.
          </p>
          <div className="mo-empty-actions">
            <Link href="/femmes" className="button button-dark">
              Voir Femmes
            </Link>
            <Link href="/hommes" className="mo-btn-outline">
              Voir Hommes
            </Link>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
