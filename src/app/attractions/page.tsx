import AttractionsList from '@/components/attractions/AttractionsList';
import { getAttractions } from '@/lib/api';
import type { Attraction } from '@/lib/types';

export default function AttractionsPage() {
  const attractions: Attraction[] = getAttractions();

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-center mb-8">
        جابه‌های گردشگری اردبیل
      </h1>
      <AttractionsList attractions={attractions} />
    </div>
  );
}
