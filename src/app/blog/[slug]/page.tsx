import { getPosts } from '@/lib/api';
import type { Post } from '@/lib/types';
import Image from 'next/image';
import React from 'react';

// Generate static pages for each post
export async function generateStaticParams() {
  const posts: Post[] = getPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

// Fetch post data
function getPost(slug: string): Post | undefined {
  const posts: Post[] = getPosts();
  return posts.find((post) => post.slug === slug);
}

export default function PostPage({ params }: { params: { slug: string } }) {
  const { slug } = React.use(params);
  const post = getPost(slug);

  if (!post) {
    return <p className="text-center">Post not found.</p>;
  }

  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <h1 className="text-4xl font-bold mb-4">{post.title_fa}</h1>
      <div className="flex items-center text-sm text-gray-500 mb-8">
        <span>{post.date}</span>
        <span className="mx-2">·</span>
        <span>نویسنده: {post.author}</span>
      </div>
      <div className="relative h-96 w-full mb-8 rounded-lg overflow-hidden">
        <Image
          src="/assets/attractions/sheikh-safi-1.jpg"
          alt={post.title_fa}
          layout="fill"
          objectFit="cover"
        />
      </div>
      <article className="prose lg:prose-xl max-w-none text-gray-800">
        <p>{post.content_fa}</p>
      </article>
      <div className="mt-8">
        {post.tags.map((tag) => (
          <span
            key={tag}
            className="bg-gray-200 text-gray-700 px-3 py-1 rounded-full text-sm mr-2"
          >
            #{tag}
          </span>
        ))}
      </div>
    </div>
  );
}
