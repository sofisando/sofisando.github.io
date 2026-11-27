import { useState } from "react";

interface ImageCarouselProps {
  images: string[];
  title: string;
}

function ImageCarousel({ images, title }: ImageCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  if (images.length === 0) return null;

  const previousImage = () => {
    setCurrentIndex((current) =>
      current === 0 ? images.length - 1 : current - 1,
    );
  };

  const nextImage = () => {
    setCurrentIndex((current) =>
      current === images.length - 1 ? 0 : current + 1,
    );
  };

  return (
    <div className="mb-14">
      <div className="relative overflow-hidden rounded-3xl border border-(--color-details) bg-black/20">
        <div className="flex items-center justify-center min-h-70 max-h-120">
          <img
            src={images[currentIndex]}
            alt={`${title} - imagen ${currentIndex + 1} de ${images.length}`}
            className="max-w-full max-h-120 object-contain"
          />
        </div>

        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={previousImage}
              aria-label="Imagen anterior"
              className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-black/60 text-white w-10 h-10 hover:bg-black/80"
            >
              ←
            </button>

            <button
              type="button"
              onClick={nextImage}
              aria-label="Imagen siguiente"
              className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-black/60 text-white w-10 h-10 hover:bg-black/80"
            >
              →
            </button>
          </>
        )}
      </div>

      {images.length > 1 && (
        <div className="flex justify-center gap-2 mt-4">
          {images.map((_, index) => (
            <button
              key={index}
              type="button"
              onClick={() => setCurrentIndex(index)}
              aria-label={`Ver imagen ${index + 1}`}
              aria-current={currentIndex === index ? "true" : undefined}
              className={`w-3 h-3 rounded-full transition-colors ${
                currentIndex === index
                  ? "bg-(--color-button)"
                  : "bg-(--color-details) opacity-50"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default ImageCarousel;
