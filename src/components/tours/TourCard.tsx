import Link from 'next/link';
import Card from '@/components/ui/Card';

interface TourCardProps {
  slug: string;
  title: string;
  duration: string;
  price: string;
}

const TourCard = ({ slug, title, duration, price }: TourCardProps) => {
  return (
    <Link href={`/tours/${slug}`}>
      <Card className="hover:shadow-xl transition-shadow duration-300 p-4">
        <h3 className="text-xl font-bold mb-2">{title}</h3>
        <p className="text-gray-600 mb-2">{duration}</p>
        <p className="text-lg font-semibold text-primary-green">{price}</p>
      </Card>
    </Link>
  );
};

export default TourCard;
