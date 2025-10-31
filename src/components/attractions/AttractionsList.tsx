'use client';

import { useState, useEffect } from 'react';
import AttractionCard from '@/components/attractions/AttractionCard';
import FilterBar from '@/components/attractions/FilterBar';
import type { Attraction } from '@/lib/types';

interface AttractionsListProps {
  attractions: Attraction[];
}

export default function AttractionsList({ attractions }: AttractionsListProps) {
  const [filteredAttractions, setFilteredAttractions] = useState<Attraction[]>(attractions);
  const [filters, setFilters] = useState({ searchQuery: '', category: 'All' });

  const categories = Array.from(new Set(attractions.map(attraction => attraction.category)));

  useEffect(() => {
    let result = attractions;

    if (filters.category !== 'All') {
      result = result.filter(attraction => attraction.category === filters.category);
    }

    if (filters.searchQuery) {
      result = result.filter(attraction =>
        attraction.title_fa.toLowerCase().includes(filters.searchQuery.toLowerCase())
      );
    }

    setFilteredAttractions(result);
  }, [filters, attractions]);

  return (
    <div>
      <FilterBar categories={categories} onFilterChange={setFilters} />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredAttractions.length > 0 ? (
          filteredAttractions.map(attraction => (
            <AttractionCard
              key={attraction.id}
              slug={attraction.slug}
              title={attraction.title_fa}
              summary={attraction.summary_fa}
              imageUrl={attraction.images[0]}
            />
          ))
        ) : (
          <p className="text-center col-span-full">هیچ جاذبه‌ای با این مشخصات یافت نشد.</p>
        )}
      </div>
    </div>
  );
}
