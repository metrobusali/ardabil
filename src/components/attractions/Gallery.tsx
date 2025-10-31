'use client';

import { useState } from 'react';
import Image from 'next/image';

interface GalleryProps {
  images: string[];
}

const Gallery = ({ images }: GalleryProps) => {
  if (!images || images.length === 0) {
    return null;
  }

  const [mainImage, setMainImage] = useState(images[0]);

  return (
    <div>
      <div className="relative h-96 w-full mb-4 rounded-lg overflow-hidden">
        <Image
          src={mainImage}
          alt="Main attraction view"
          layout="fill"
          objectFit="cover"
        />
      </div>
      <div className="flex gap-4">
        {images.map((image, index) => (
          <div
            key={index}
            className={`relative h-24 w-24 rounded-lg overflow-hidden cursor-pointer border-2 ${mainImage === image ? 'border-primary-green' : 'border-transparent'}`}
            onClick={() => setMainImage(image)}
          >
            <Image
              src={image}
              alt={`Attraction view ${index + 1}`}
              layout="fill"
              objectFit="cover"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Gallery;
