import Hero from '@/components/shared/Hero';
import AttractionCard from '@/components/attractions/AttractionCard';
import TourCard from '@/components/tours/TourCard';
import BlogCard from '@/components/blog/BlogCard';
import { getAttractions, getTours, getPosts } from '@/lib/api';
import type { Attraction, Tour, Post } from '@/lib/types';

export default function Home() {
  const attractions: Attraction[] = getAttractions().slice(0, 4);
  const tours: Tour[] = getTours().slice(0, 3);
  const posts: Post[] = getPosts().slice(0, 3);

  return (
    <div>
      <Hero />
      <div className="container mx-auto px-4 py-12">
        <section>
          <h2 className="text-3xl font-bold text-center mb-8">
            جاذبه‌های ویژه
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {attractions.map((attraction) => (
              <AttractionCard
                key={attraction.id}
                slug={attraction.slug}
                title={attraction.title_fa}
                summary={attraction.summary_fa}
                imageUrl={attraction.images[0]}
              />
            ))}
          </div>
        </section>

        <section className="mt-12">
          <h2 className="text-3xl font-bold text-center mb-8">تورهای محبوب</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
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
        </section>

        <section className="mt-12">
          <h2 className="text-3xl font-bold text-center mb-8">
            آخرین نوشته‌های وبلاگ
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {posts.map((post) => (
              <BlogCard
                key={post.id}
                slug={post.slug}
                title={post.title_fa}
                excerpt={post.excerpt_fa}
                imageUrl="/assets/attractions/shorabil-1.jpg" // Placeholder image
                date={post.date}
              />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
