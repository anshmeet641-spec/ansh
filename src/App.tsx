import { useMemo, useState } from 'react';
import type { Bike } from '@/types';
import { BIKES, PRICE_RANGES } from '@/data/bikes';
import { useReveal } from '@/hooks/useReveal';
import Navbar from '@/components/Navbar';
import SearchFilters from '@/components/SearchFilters';
import BikeDetailsModal from '@/components/BikeDetailsModal';
import Hero from '@/sections/Hero';
import Collection from '@/sections/Collection';
import PopularBikes from '@/sections/PopularBikes';
import NewArrivals from '@/sections/NewArrivals';
import Contact from '@/sections/Contact';
import Footer from '@/sections/Footer';

export default function App() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [priceRange, setPriceRange] = useState('All');
  const [selectedBike, setSelectedBike] = useState<Bike | null>(null);
  const sectionRef = useReveal<HTMLDivElement>();
  const [collectionKey, setCollectionKey] = useState(0);
  const collectionRef = useReveal<HTMLElement>(collectionKey);

  const filteredBikes = useMemo(() => {
    const range = PRICE_RANGES.find((r) => r.label === priceRange);
    const q = query.trim().toLowerCase();
    return BIKES.filter((bike) => {
      if (category !== 'All' && bike.category !== category) return false;
      if (range && (bike.price < range.min || bike.price >= range.max)) return false;
      if (q) {
        const haystack = `${bike.name} ${bike.brand} ${bike.category} ${bike.year}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [query, category, priceRange, collectionKey]);

  const popularBikes = BIKES.filter((b) => b.isPopular).slice(0, 6);
  const newBikes = BIKES.filter((b) => b.isNew);

  const handleQueryChange = (q: string) => {
    setQuery(q);
    setCollectionKey((k) => k + 1);
  };
  const handleCategoryChange = (c: string) => {
    setCategory(c);
    setCollectionKey((k) => k + 1);
  };
  const handlePriceRangeChange = (r: string) => {
    setPriceRange(r);
    setCollectionKey((k) => k + 1);
  };

  return (
    <div className="min-h-screen bg-neutral-950">
      <Navbar />
      <Hero />

      <main ref={collectionRef}>
        <section className="mx-auto max-w-7xl px-4 pt-20 sm:px-6 lg:px-8">
          <SearchFilters
            query={query}
            onQueryChange={handleQueryChange}
            category={category}
            onCategoryChange={handleCategoryChange}
            priceRange={priceRange}
            onPriceRangeChange={handlePriceRangeChange}
            resultCount={filteredBikes.length}
          />
        </section>

        <Collection key={collectionKey} bikes={filteredBikes} onViewDetails={setSelectedBike} />
        <PopularBikes bikes={popularBikes} onViewDetails={setSelectedBike} />
        <div ref={sectionRef}>
          <NewArrivals bikes={newBikes} onViewDetails={setSelectedBike} />
        </div>
        <Contact />
      </main>

      <Footer />
      <BikeDetailsModal bike={selectedBike} onClose={() => setSelectedBike(null)} />
    </div>
  );
}
