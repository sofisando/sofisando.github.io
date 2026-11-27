
import { useEffect, useRef, useState } from "react";

interface ImageCarouselProps {
  images: string[];
  title: string;
}

function ImageCarousel({ images, title }: ImageCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState<"next" | "previous">("next");

  const loadedImages = useRef<Set<string>>(new Set());

  // Precarga las imágenes del carrusel
  useEffect(() => {
    images.forEach((src) => {
      const image = new Image();

      image.onload = () => {
        loadedImages.current.add(src);
      };

      image.src = src;

      if (image.complete && image.naturalWidth > 0) {
        loadedImages.current.add(src);
      }
    });
  }, [images]);

  if (images.length === 0) return null;

  // Cambia de imagen solamente cuando está cargada
  const changeImage = (
    nextIndex: number,
    nextDirection: "next" | "previous"
  ) => {
    if (nextIndex === currentIndex) return;

    const src = images[nextIndex];

    setDirection(nextDirection);

    if (loadedImages.current.has(src)) {
      setCurrentIndex(nextIndex);
      return;
    }

    const image = new Image();

    image.onload = () => {
      loadedImages.current.add(src);
      setCurrentIndex(nextIndex);
    };

    image.src = src;
  };

  const previousImage = () => {
    const nextIndex =
      currentIndex === 0 ? images.length - 1 : currentIndex - 1;

    changeImage(nextIndex, "previous");
  };

  const nextImage = () => {
    const nextIndex =
      currentIndex === images.length - 1 ? 0 : currentIndex + 1;

    changeImage(nextIndex, "next");
  };

  return (
    <div className="mb-14">
      <div className="relative w-full h-[clamp(17.5rem,56.25vw,30rem)] overflow-hidden rounded-3xl border border-(--color-details) bg-black/20">

        <div
          key={currentIndex}
          className={`absolute inset-0 flex items-center justify-center animate-carousel-${direction}`}
        >
          <img
            src={images[currentIndex]}
            alt={`${title} - imagen ${currentIndex + 1} de ${images.length}`}
            className="max-w-full max-h-full object-contain"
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
              onClick={() =>
                changeImage(
                  index,
                  index > currentIndex ? "next" : "previous"
                )
              }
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
