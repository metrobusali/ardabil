import Link from 'next/link';
import Image from 'next/image';
import Card from '@/components/ui/Card';

interface AttractionCardProps {
  slug: string;
  title: string;
  summary: string;
  imageUrl: string;
}

const AttractionCard = ({
  slug,
  title,
  summary,
  imageUrl,
}: AttractionCardProps) => {
  return (
    <Link href={`/attractions/${slug}`}>
      <Card className="hover:shadow-xl transition-shadow duration-300">
        <div className="relative h-48">
          <Image src={imageUrl} alt={title} layout="fill" objectFit="cover" />
        </div>
        <div className="p-4">
          <h3 className="text-xl font-bold mb-2">{title}</h3>
          <p className="text-gray-600">{summary}</p>
        </div>
      </Card>
    </Link>
  );
};

export default AttractionCard;
