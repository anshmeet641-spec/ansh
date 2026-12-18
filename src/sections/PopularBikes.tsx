import type { Bike } from '@/types';
import BikeCard from '@/components/BikeCard';

interface Props {
  bikes: Bike[];
  onViewDetails: (bike: Bike) => void;
}

export default function PopularBikes({ bikes, onViewDetails }: Props) {
  return (
    <section id="popular" className="border-y border-white/10 bg-neutral-900/50 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="reveal max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-red-500">
            Rider Favourites
          </p>
          <h2
            className="mt-3 text-3xl font-bold text-white sm:text-4xl"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            Popular Bikes
          </h2>
          <p className="mt-3 leading-relaxed text-neutral-400">
            The machines our riders can&apos;t stop talking about — tested, reviewed and rated by
            the ANSH community.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {bikes.map((bike) => (
            <BikeCard key={bike.id} bike={bike} onViewDetails={onViewDetails} badge="Popular" />
          ))}
        </div>
      </div>
    </section>
  );
}
