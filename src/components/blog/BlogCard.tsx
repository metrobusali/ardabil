import Link from 'next/link';
import Image from 'next/image';
import Card from '@/components/ui/Card';

interface BlogCardProps {
  slug: string;
  title: string;
  excerpt: string;
  imageUrl: string;
  date: string;
}

const BlogCard = ({ slug, title, excerpt, imageUrl, date }: BlogCardProps) => {
  return (
    <Link href={`/blog/${slug}`}>
      <Card className="hover:shadow-xl transition-shadow duration-300">
        <div className="relative h-48">
          <Image src={imageUrl} alt={title} layout="fill" objectFit="cover" />
        </div>
        <div className="p-4">
          <p className="text-sm text-gray-500 mb-2">{date}</p>
          <h3 className="text-xl font-bold mb-2">{title}</h3>
          <p className="text-gray-600">{excerpt}</p>
        </div>
      </Card>
    </Link>
  );
};

export default BlogCard;
