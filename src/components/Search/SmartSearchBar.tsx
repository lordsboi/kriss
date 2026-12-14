import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Clock, MessageCircle, Search, Tag, X } from 'lucide-react';
import { ALL_CATEGORIES } from '../../data/categories';
import { PRODUCTS } from '../../data/products';
import { useUI } from '../../context/UIContext';
import { formatNaira, getSearchSuggestions } from '../../utils/catalog';
import { buildWhatsAppEnquiryUrl } from '../../utils/whatsapp';
import { ProductImage } from '../ProductCard/ProductImage';

interface SmartSearchBarProps {
  placeholder?: string;
  compact?: boolean;
  onNavigate?: () => void;
}

type HighlightItem =
  | { type: 'product'; id: string; label: string }
  | { type: 'category'; slug: string; department: 'parts' | 'accessories'; label: string }
  | { type: 'recent'; term: string };

export function SmartSearchBar({
  placeholder = 'Search keyword(s) / Ford OEM part number',
  compact = false,
  onNavigate,
}: SmartSearchBarProps) {
  const navigate = useNavigate();
  const { recentSearches, addRecentSearch, clearRecentSearches } = useUI();
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const suggestions = useMemo(
    () => getSearchSuggestions(query, PRODUCTS, ALL_CATEGORIES, 5, 3),
    [query]
  );

  const flatItems = useMemo<HighlightItem[]>(() => {
    if (!query.trim()) {
      return recentSearches.map((term) => ({ type: 'recent', term }));
    }
    const list: HighlightItem[] = [];
    suggestions.categories.forEach((c) =>
      list.push({ type: 'category', slug: c.slug, department: c.department, label: c.name })
    );
    suggestions.products.forEach((p) =>
      list.push({ type: 'product', id: p.id, label: p.name })
    );
    return list;
  }, [query, recentSearches, suggestions]);

  useEffect(() => {
    setActiveIndex(-1);
  }, [query]);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const submitSearch = (searchTerm: string) => {
    const cleaned = searchTerm.trim();
    if (!cleaned) return;
    addRecentSearch(cleaned);
    setOpen(false);
    navigate(`/catalog?q=${encodeURIComponent(cleaned)}`);
    onNavigate?.();
  };

  const handleSelectItem = (item: HighlightItem) => {
    if (item.type === 'product') {
      addRecentSearch(query.trim() || item.label);
      setOpen(false);
      navigate(`/product/${item.id}`);
      onNavigate?.();
    } else if (item.type === 'category') {
      addRecentSearch(item.label);
      setOpen(false);
      navigate(
        `/catalog?department=${encodeURIComponent(item.department)}&category=${encodeURIComponent(
          item.slug
        )}`
      );
      onNavigate?.();
    } else {
      setQuery(item.term);
      submitSearch(item.term);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Escape') {
      setOpen(false);
      return;
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setOpen(true);
      setActiveIndex((prev) => (prev < flatItems.length - 1 ? prev + 1 : 0));
      return;
    }
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) => (prev > 0 ? prev - 1 : flatItems.length - 1));
      return;
    }
    if (e.key === 'Enter') {
      e.preventDefault();
      if (activeIndex >= 0 && flatItems[activeIndex]) {
        handleSelectItem(flatItems[activeIndex]);
      } else {
        submitSearch(query);
      }
    }
  };

  const hasResults = suggestions.products.length > 0 || suggestions.categories.length > 0;
  const whatsappNotFoundUrl = buildWhatsAppEnquiryUrl(
    `Hello Kriss Auto Ventures, I am searching for a Ford part: "${query.trim()}". Could your team help locate it?`
  );

  return (
    <div ref={containerRef} className="relative w-full">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          submitSearch(query);
        }}
        role="search"
        aria-label="Search Ford parts and accessories"
        className="relative flex items-center"
      >
        <Search
          className="w-4 h-4 text-[#777777] absolute left-3.5 pointer-events-none"
          aria-hidden="true"
        />
        <input
          ref={inputRef}
          type="search"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          aria-label="Search keyword or Ford OEM part number"
          aria-expanded={open}
          aria-autocomplete="list"
          className={`w-full bg-white border border-neutral-300 text-[#1A1A2E] placeholder:text-[#777777] focus:outline-none focus:border-[#950740] focus:ring-2 focus:ring-[#950740]/15 transition-colors rounded-full pl-10 pr-20 ${
            compact ? 'py-2 text-xs' : 'py-2.5 text-sm'
          }`}
        />
        {query && (
          <button
            type="button"
            onClick={() => {
              setQuery('');
              inputRef.current?.focus();
            }}
            aria-label="Clear search query"
            className="absolute right-11 p-1.5 text-[#777777] hover:text-[#1A1A2E] transition-colors"
          >
            <X className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        )}
        <button
          type="submit"
          aria-label="Submit search"
          className="absolute right-1.5 px-3 py-1.5 rounded-full bg-[#950740] hover:bg-[#6F0530] text-white text-xs font-semibold transition-colors cursor-pointer"
        >
          Go
        </button>
      </form>

      {open && (
        <div
          className="absolute left-0 right-0 top-full mt-2 bg-white border border-neutral-200 rounded-xl shadow-xl z-50 overflow-hidden animate-fade-in"
          role="listbox"
          aria-label="Search suggestions"
        >
          {!query.trim() ? (
            <div className="p-4">
              <div className="flex items-center justify-between mb-2.5">
                <span className="text-xs font-semibold text-[#777777]">Recent Searches</span>
                {recentSearches.length > 0 && (
                  <button
                    type="button"
                    onClick={clearRecentSearches}
                    className="text-xs text-[#950740] hover:underline cursor-pointer"
                  >
                    Clear
                  </button>
                )}
              </div>
              {recentSearches.length === 0 ? (
                <p className="text-xs text-[#777777] py-2">
                  Try searching for Brake Pads, ECU, Oil Filter, Ranger, or F-150.
                </p>
              ) : (
                <ul className="space-y-1">
                  {recentSearches.map((term, idx) => (
                    <li key={term}>
                      <button
                        type="button"
                        onClick={() => {
                          setQuery(term);
                          submitSearch(term);
                        }}
                        className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-left text-sm transition-colors cursor-pointer ${
                          activeIndex === idx
                            ? 'bg-[#FDF2F6] text-[#950740]'
                            : 'text-[#1A1A2E] hover:bg-[#F4F4F4]'
                        }`}
                      >
                        <Clock className="w-3.5 h-3.5 text-[#777777] shrink-0" aria-hidden="true" />
                        <span className="truncate">{term}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
              <div className="mt-3 pt-3 border-t border-neutral-100 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[#777777]">
                <span className="font-medium text-[#1A1A2E]">Quick jump:</span>
                {['Brake Pad', 'ECU', 'Shock Absorber', 'Floor Mat'].map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => {
                      setQuery(term);
                      submitSearch(term);
                    }}
                    className="hover:text-[#950740] underline-offset-2 hover:underline cursor-pointer"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          ) : hasResults ? (
            <div className="divide-y divide-neutral-100 max-h-[420px] overflow-y-auto">
              {suggestions.categories.length > 0 && (
                <div className="p-3">
                  <p className="px-2 pb-1.5 text-xs font-semibold text-[#777777]">
                    Matching Categories
                  </p>
                  <ul className="space-y-0.5">
                    {suggestions.categories.map((cat, idx) => (
                      <li key={cat.id}>
                        <button
                          type="button"
                          onClick={() =>
                            handleSelectItem({
                              type: 'category',
                              slug: cat.slug,
                              department: cat.department,
                              label: cat.name,
                            })
                          }
                          className={`w-full flex items-center justify-between px-2.5 py-2 rounded-lg text-sm transition-colors cursor-pointer ${
                            activeIndex === idx
                              ? 'bg-[#FDF2F6] text-[#950740]'
                              : 'text-[#1A1A2E] hover:bg-[#F4F4F4]'
                          }`}
                        >
                          <span className="flex items-center gap-2">
                            <Tag className="w-3.5 h-3.5 text-[#950740]" aria-hidden="true" />
                            <span className="font-medium">{cat.name}</span>
                          </span>
                          <span className="text-xs text-[#777777] capitalize">
                            {cat.department}
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {suggestions.products.length > 0 && (
                <div className="p-3">
                  <p className="px-2 pb-1.5 text-xs font-semibold text-[#777777]">
                    Matching Parts &amp; Accessories
                  </p>
                  <ul className="space-y-1">
                    {suggestions.products.map((product, idx) => {
                      const itemIdx = suggestions.categories.length + idx;
                      return (
                        <li key={product.id}>
                          <button
                            type="button"
                            onClick={() =>
                              handleSelectItem({
                                type: 'product',
                                id: product.id,
                                label: product.name,
                              })
                            }
                            className={`w-full flex items-center gap-3 p-2 rounded-lg text-left transition-colors cursor-pointer ${
                              activeIndex === itemIdx
                                ? 'bg-[#FDF2F6]'
                                : 'hover:bg-[#F4F4F4]'
                            }`}
                          >
                            <div className="w-12 h-9 rounded-md overflow-hidden bg-[#F4F4F4] shrink-0">
                              <ProductImage
                                src={product.image}
                                alt={product.name}
                                imagePosition={product.imagePosition}
                                className="w-full h-full"
                              />
                            </div>
                            <div className="min-w-0 flex-1">
                              <p className="text-sm font-semibold text-[#1A1A2E] truncate">
                                {product.name}
                              </p>
                              <p className="text-xs text-[#777777] flex items-center gap-1.5">
                                <span className="font-mono-tabular">{product.demoRef}</span>
                                <span aria-hidden="true">·</span>
                                <span>{product.categoryName}</span>
                              </p>
                            </div>
                            <span className="text-xs font-semibold font-mono-tabular text-[#950740] shrink-0">
                              {formatNaira(product.priceNgn)}
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}

              <div className="p-2.5 bg-[#FAFAFA]">
                <button
                  type="button"
                  onClick={() => submitSearch(query)}
                  className="w-full flex items-center justify-center gap-2 py-2 text-xs font-semibold text-[#950740] hover:text-[#6F0530] transition-colors cursor-pointer"
                >
                  <span>View all catalogue results for &ldquo;{query.trim()}&rdquo;</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          ) : (
            <div className="p-6 text-center">
              <p className="text-sm font-semibold text-[#1A1A2E]">
                Can&apos;t find the part you&apos;re looking for?
              </p>
              <p className="text-xs text-[#777777] mt-1 max-w-sm mx-auto">
                Send us an enquiry and our team can help you locate the component.
              </p>
              <a
                href={whatsappNotFoundUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#950740] hover:bg-[#6F0530] text-white text-xs font-semibold transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Enquire on WhatsApp</span>
              </a>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
