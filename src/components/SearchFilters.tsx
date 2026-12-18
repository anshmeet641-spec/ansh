import { Search, X } from 'lucide-react';
import { CATEGORIES, PRICE_RANGES } from '@/data/bikes';

interface Props {
  query: string;
  onQueryChange: (q: string) => void;
  category: string;
  onCategoryChange: (c: string) => void;
  priceRange: string;
  onPriceRangeChange: (r: string) => void;
  resultCount: number;
}

export default function SearchFilters({
  query,
  onQueryChange,
  category,
  onCategoryChange,
  priceRange,
  onPriceRangeChange,
  resultCount,
}: Props) {
  const hasFilters = query || category !== 'All' || priceRange !== 'All';

  return (
    <div className="reveal rounded-xl border border-white/10 bg-neutral-900/80 p-4 backdrop-blur-sm sm:p-5">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder="Search by name, brand or category..."
            className="w-full rounded-md border border-white/10 bg-neutral-950 py-3 pl-10 pr-10 text-sm text-white placeholder-neutral-500 outline-none transition-colors focus:border-red-500"
          />
          {query && (
            <button
              onClick={() => onQueryChange('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 transition-colors hover:text-white"
              aria-label="Clear search"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <div className="flex flex-col gap-4 sm:flex-row">
          <select
            value={category}
            onChange={(e) => onCategoryChange(e.target.value)}
            className="rounded-md border border-white/10 bg-neutral-950 px-4 py-3 text-sm text-white outline-none transition-colors focus:border-red-500"
            aria-label="Filter by category"
          >
            <option value="All">All Categories</option>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>

          <select
            value={priceRange}
            onChange={(e) => onPriceRangeChange(e.target.value)}
            className="rounded-md border border-white/10 bg-neutral-950 px-4 py-3 text-sm text-white outline-none transition-colors focus:border-red-500"
            aria-label="Filter by price range"
          >
            <option value="All">Any Price</option>
            {PRICE_RANGES.map((r) => (
              <option key={r.label} value={r.label}>
                {r.label}
              </option>
            ))}
          </select>

          {hasFilters && (
            <button
              onClick={() => {
                onQueryChange('');
                onCategoryChange('All');
                onPriceRangeChange('All');
              }}
              className="flex items-center justify-center gap-1.5 rounded-md border border-white/10 px-4 py-3 text-sm font-medium text-neutral-300 transition-colors hover:border-red-500 hover:text-red-400"
            >
              <X className="h-4 w-4" />
              Reset
            </button>
          )}
        </div>
      </div>

      <p className="mt-3 text-xs text-neutral-400">
        Showing <span className="font-semibold text-red-400">{resultCount}</span>{' '}
        {resultCount === 1 ? 'bike' : 'bikes'}
      </p>
    </div>
  );
}
