import BlogCard from '@/components/blog/BlogCard';
import { getPosts } from '@/lib/api';
import type { Post } from '@/lib/types';

export default function BlogPage() {
  const posts: Post[] = getPosts();

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-center mb-8">
        وبلاگ گردشگری اردبیل
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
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
    </div>
  );
}
