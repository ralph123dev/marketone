'use client';

import { useMemo, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { allProducts, searchProducts } from '@/data/products';
import ProductCard from './ProductCard';

const CATEGORIES = [
  { id: 'all', label: 'Tous' },
  { id: 'femmes', label: 'Femmes' },
  { id: 'hommes', label: 'Hommes' },
  { id: 'nouveautes', label: 'Nouveautés' },
];

function SearchInner({ query }) {
  const router = useRouter();
  const [input, setInput] = useState(query);
  const [category, setCategory] = useState('all');

  const results = useMemo(() => {
    const base = query.trim() ? searchProducts(query) : allProducts;
    if (category === 'all') return base;
    return base.filter((item) => item.category === category);
  }, [query, category]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = input.trim();
    router.push(
      trimmed ? `/recherche?q=${encodeURIComponent(trimmed)}` : '/recherche',
    );
  };

  return (
    <section className="mo-catalog-section page-width">
      <div className="mo-search-controls">
        <form className="mo-search-page-form" onSubmit={handleSubmit}>
          <input
            type="search"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Rechercher un costume, tailleur, couleur..."
            aria-label="Rechercher un article"
          />
          <button type="submit" className="button button-dark">
            Rechercher
          </button>
        </form>

        <div
          className="mo-filter-pills"
          role="group"
          aria-label="Filtrer par catégorie"
        >
          {CATEGORIES.map((cat) => (
            <button
              type="button"
              key={cat.id}
              className={`mo-filter-pill${category === cat.id ? ' is-active' : ''}`}
              onClick={() => setCategory(cat.id)}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      <p className="mo-search-summary">
        {query.trim()
          ? `${results.length} résultat${results.length > 1 ? 's' : ''} pour « ${query.trim()} »`
          : `${results.length} article${results.length > 1 ? 's' : ''} disponible${results.length > 1 ? 's' : ''}`}
      </p>

      {results.length === 0 ? (
        <div className="mo-empty-card">
          <p className="mo-empty-title">
            Aucun article trouvé pour « {query.trim()} »
          </p>
          <p className="mo-empty-sub">
            Essayez un autre mot-clé comme « costume », « tailleur », « bleu »,
            « bordeaux » ou explorez toutes nos collections.
          </p>
          <button
            type="button"
            className="button button-dark"
            onClick={() => {
              setInput('');
              setCategory('all');
              router.push('/recherche');
            }}
          >
            Voir tous les articles
          </button>
        </div>
      ) : (
        <div className="product-grid">
          {results.map((product, idx) => (
            <ProductCard
              key={product.id}
              product={product}
              hasGradient={idx < 3}
              index={idx}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default function SearchClient() {
  const searchParams = useSearchParams();
  const q = searchParams.get('q') || '';
  return <SearchInner key={q} query={q} />;
}
