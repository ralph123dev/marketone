import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import ProductDetailClient from '@/components/ProductDetailClient';
import SiteShell from '@/components/SiteShell';
import { allProducts, getProductById } from '@/data/products';

export function generateStaticParams() {
  return allProducts.map((product) => ({
    id: String(product.id),
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = getProductById(id);
  if (!product) {
    return { title: 'Article introuvable — Market One' };
  }
  return {
    title: `${product.name} — Market One`,
    description: product.longDescription,
  };
}

export default function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <SiteShell>
      <Suspense
        fallback={
          <section className="mo-detail-section page-width">
            <p className="mo-muted-empty">Chargement de l’article...</p>
          </section>
        }
      >
        <ProductPageContent params={params} />
      </Suspense>
    </SiteShell>
  );
}

async function ProductPageContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = getProductById(id);

  if (!product) {
    notFound();
  }

  return <ProductDetailClient productId={product.id} />;
}
