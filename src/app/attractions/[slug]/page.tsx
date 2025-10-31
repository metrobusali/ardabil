import { getAttractions } from '@/lib/api';
import type { Attraction } from '@/lib/types';
import Gallery from '@/components/attractions/Gallery';
import MapPlaceholder from '@/components/shared/MapPlaceholder';
import AttractionCard from '@/components/attractions/AttractionCard';
import Button from '@/components/ui/Button';
import React from 'react';

// Generate static pages for each attraction
export async function generateStaticParams() {
  const attractions: Attraction[] = getAttractions();
  return attractions.map((attraction) => ({
    slug: attraction.slug,
  }));
}

// Fetch attraction data
function getAttraction(slug: string): Attraction | undefined {
  const attractions: Attraction[] = getAttractions();
  return attractions.find((attraction) => attraction.slug === slug);
}

export default function AttractionDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const { slug } = React.use(params);
  const attraction = getAttraction(slug);

  if (!attraction) {
    return <p className="text-center">Attraction not found.</p>;
  }

  const relatedAttractions = getAttractions()
    .filter(
      (item: Attraction) =>
        item.category === attraction.category && item.id !== attraction.id,
    )
    .slice(0, 3);

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-4">{attraction.title_fa}</h1>
      <p className="text-lg text-gray-600 mb-8">{attraction.summary_fa}</p>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <Gallery images={attraction.images} />
          <div className="mt-8">
            <h2 className="text-2xl font-bold mb-4">توضیحات</h2>
            <p className="text-gray-700 leading-relaxed">
              {attraction.content_fa}
            </p>
          </div>
        </div>
        <div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-2xl font-bold mb-4">موقعیت مکانی</h2>
            <MapPlaceholder />
            <Button className="w-full mt-6">افزودن به برنامه سفر</Button>
          </div>
        </div>
      </div>

      {relatedAttractions.length > 0 && (
        <div className="mt-12">
          <h2 className="text-3xl font-bold text-center mb-8">
            جاذبه‌های مشابه
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {relatedAttractions.map((related: Attraction) => (
              <AttractionCard
                key={related.id}
                slug={related.slug}
                title={related.title_fa}
                summary={related.summary_fa}
                imageUrl={related.images[0]}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
