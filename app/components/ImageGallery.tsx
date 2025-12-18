"use client";

import Image from "next/image";
import { useState } from "react";

import { Product } from "../types";

type Props = {
  media_gallery?: Product["media_gallery"];
  image?: Product["image"];
};

const ImageGallery = ({ media_gallery, image }: Props) => {
  const [selectedIndex, setSelectedIndex] = useState(0);

  const galleryImages = media_gallery
    ? media_gallery
        .filter((img) => !img.disabled)
        .sort((a, b) => a.position - b.position)
    : [];

  const displayImages =
    galleryImages.length > 0 ? galleryImages : image ? [image] : [];

  const handleThumbnailClick = (index: number) => {
    setSelectedIndex(index);
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="aspect-square relative overflow-hidden rounded-xl border border-gray-100 bg-gray-50">
        {displayImages.length > 0 && (
          <Image
            src={displayImages[selectedIndex].url}
            alt={displayImages[selectedIndex].label || "Product Image"}
            fill
            className="object-contain p-4"
            priority
          />
        )}
      </div>

      {displayImages.length > 1 && (
        <div className="grid grid-cols-4 gap-2">
          {displayImages.map((img, index) => (
            <button
              key={img.url}
              type="button"
              onClick={() => handleThumbnailClick(index)}
              aria-label={`View ${img.label || `image ${index + 1}`}`}
              aria-pressed={selectedIndex === index}
              className={`aspect-square relative overflow-hidden rounded-lg border-2 bg-gray-50 transition-all hover:border-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
                selectedIndex === index ? "border-blue-500" : "border-gray-200"
              }`}
            >
              <Image
                src={img.url}
                alt={img.label || "Product thumbnail"}
                fill
                className="object-contain p-2"
                sizes="(max-width: 1024px) 25vw, 12vw"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default ImageGallery;
