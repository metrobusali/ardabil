import { getTours } from '@/lib/api';
import type { Tour } from '@/lib/types';
import BookingForm from '@/components/tours/BookingForm';
import React from 'react';

// Generate static pages for each tour
export async function generateStaticParams() {
  const tours: Tour[] = getTours();
  return tours.map((tour) => ({
    slug: tour.slug,
  }));
}

// Fetch tour data
function getTour(slug: string): Tour | undefined {
  const tours: Tour[] = getTours();
  return tours.find((tour) => tour.slug === slug);
}

export default function TourDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const { slug } = React.use(params);
  const tour = getTour(slug);

  if (!tour) {
    return <p className="text-center">Tour not found.</p>;
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <h1 className="text-4xl font-bold mb-4">{tour.title_fa}</h1>
          <p className="text-lg text-gray-600 mb-8">{tour.summary_fa}</p>

          <h2 className="text-2xl font-bold mb-4">برنامه سفر</h2>
          <div className="space-y-4">
            {tour.itinerary.map((item) => (
              <div
                key={item.day}
                className="border-r-4 border-primary-green pr-4"
              >
                <h3 className="font-bold">روز {item.day}</h3>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
        <div>
          <div className="bg-white p-6 rounded-lg shadow-md sticky top-24">
            <h2 className="text-2xl font-bold mb-4">رزرو تور</h2>
            <p className="text-xl font-semibold text-primary-green mb-4">
              {tour.price_fa}
            </p>
            <BookingForm />
          </div>
        </div>
      </div>
    </div>
  );
}
