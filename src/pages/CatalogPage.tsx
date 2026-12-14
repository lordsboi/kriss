import React from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { StoreDepartment } from '../types';
import { usePageMeta } from '../hooks/usePageMeta';
import { CatalogSection } from '../components/ProductGrid/CatalogSection';

export function CatalogPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const rawDept = searchParams.get('department');
  const department: StoreDepartment | 'all' =
    rawDept === 'parts' || rawDept === 'accessories' ? rawDept : 'all';
  const initialCategory = searchParams.get('category') || 'all';
  const initialQuery = searchParams.get('q') || '';
  const initialModel = searchParams.get('model') || '';

  usePageMeta(
    'Ford Parts & Accessories Catalogue | Kriss Auto Ventures',
    'Browse, search, and filter Ford spare parts and accessories by category, Ford model, condition, and availability.'
  );

  const setDepartmentTab = (nextDept: StoreDepartment | 'all') => {
    const next = new URLSearchParams(searchParams);
    if (nextDept === 'all') {
      next.delete('department');
    } else {
      next.set('department', nextDept);
    }
    next.delete('category');
    setSearchParams(next);
  };

  return (
    <div className="bg-white">
      <section className="bg-[#1A1A2E] text-white py-10 sm:py-12 border-b border-white/10">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <nav aria-label="Breadcrumb" className="text-xs text-white/65 flex items-center gap-2">
              <Link to="/parts" className="hover:text-white">
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-white font-medium">Catalogue</span>
            </nav>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Ford Parts &amp; Accessories Catalogue
            </h1>
            <p className="text-sm text-white/75 max-w-2xl">
              Search by component name, Ford model, or demo reference number. Switch departments or
              filter by illustrative vehicle compatibility.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Catalogue department"
            className="inline-flex items-center p-1 rounded-full bg-white/10 border border-white/15 shrink-0 self-start md:self-auto"
          >
            {(
              [
                { id: 'all', label: 'All Items' },
                { id: 'parts', label: 'Spare Parts' },
                { id: 'accessories', label: 'Accessories' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={department === tab.id}
                onClick={() => setDepartmentTab(tab.id)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  department === tab.id
                    ? 'bg-[#950740] text-white'
                    : 'text-white/80 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <CatalogSection
        department={department}
        heading="Browse Catalogue"
        subheading="Refine results using category, availability, condition, and your saved Ford vehicle."
        initialCategory={initialCategory}
        initialQuery={initialQuery}
        initialModelFilter={initialModel}
      />
    </div>
  );
}
