import { Suspense } from 'react';
import Footer from './Footer';
import Header from './Header';

export default function SiteShell({ children }) {
  return (
    <main>
      <div className="shipping-note">Paiement à la livraison</div>
      <Suspense fallback={<div className="header-fallback" />}>
        <Header />
      </Suspense>
      {children}
      <Footer />
    </main>
  );
}
