import { Suspense } from 'react';
import Link from 'next/link';
import ProfileClient from '@/components/ProfileClient';
import SiteShell from '@/components/SiteShell';

export const metadata = {
  title: 'Mon Profil — Market One',
  description: 'Créez votre profil ou connectez-vous sur Market One.',
};

export default function ProfilPage() {
  return (
    <SiteShell>
      <div className="mo-page-hero mo-page-hero-compact page-width">
        <nav className="mo-breadcrumb" aria-label="Fil d’Ariane">
          <Link href="/">Accueil</Link>
          <span aria-hidden="true">/</span>
          <span>Profil</span>
        </nav>
      </div>
      <Suspense
        fallback={
          <div className="page-width mo-profile-section">
            <div className="mo-profile-card">Chargement du profil...</div>
          </div>
        }
      >
        <ProfileClient />
      </Suspense>
    </SiteShell>
  );
}
