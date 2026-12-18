import type { Bike } from '@/types';
import BikeCard from '@/components/BikeCard';
import { GALLERY_IMAGES } from '@/data/bikes';

interface Props {
  bikes: Bike[];
  onViewDetails: (bike: Bike) => void;
}

function SectionHeading({
  kicker,
  title,
  description,
}: {
  kicker: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="reveal max-w-2xl">
      <p className="text-sm font-semibold uppercase tracking-[0.25em] text-red-500">{kicker}</p>
      <h2
        className="mt-3 text-3xl font-bold text-white sm:text-4xl"
        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
      >
        {title}
      </h2>
      {description && <p className="mt-3 leading-relaxed text-neutral-400">{description}</p>}
    </div>
  );
}

export default function Collection({ bikes, onViewDetails }: Props) {
  if (bikes.length === 0) {
    return (
      <section id="collection" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading
          kicker="The Collection"
          title="Every Machine, One Showroom"
          description="Search and filter our full lineup by name, category and price."
        />
        <div className="reveal mt-10 rounded-xl border border-white/10 bg-neutral-900 p-16 text-center">
          <p className="text-lg font-semibold text-white">No bikes match your search</p>
          <p className="mt-2 text-sm text-neutral-400">
            Try a different keyword or reset the filters.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section id="collection" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeading
        kicker="The Collection"
        title="Every Machine, One Showroom"
        description="Search and filter our full lineup by name, category and price."
      />

      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {bikes.map((bike) => (
          <BikeCard key={bike.id} bike={bike} onViewDetails={onViewDetails} />
        ))}
      </div>

      <div className="mt-20 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {GALLERY_IMAGES.map((src, i) => (
          <div
            key={src}
            className="reveal reveal-delay-1 group relative aspect-square overflow-hidden rounded-xl"
            style={{ transitionDelay: `${i * 0.08}s` }}
          >
            <img
              src={src}
              alt={`ANSH Bikes lifestyle ${i + 1}`}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-neutral-950/30 transition-colors duration-300 group-hover:bg-transparent" />
          </div>
        ))}
      </div>
    </section>
  );
}
