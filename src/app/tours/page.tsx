import TourCard from '@/components/tours/TourCard';
import { getTours } from '@/lib/api';
import type { Tour } from '@/lib/types';

export default function ToursPage() {
  const tours: Tour[] = getTours();

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-center mb-8">
        تورهای گردشگری اردبیل
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {tours.map((tour) => (
          <TourCard
            key={tour.id}
            slug={tour.slug}
            title={tour.title_fa}
            duration={tour.duration_fa}
            price={tour.price_fa}
          />
        ))}
      </div>
    </div>
  );
}
