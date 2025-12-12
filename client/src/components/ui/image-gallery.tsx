import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { ZoomIn } from "lucide-react";
import { useState } from "react";
import { Lightbox } from "./lightbox";

interface ImageItem {
  src: string;
  alt: string;
  caption?: string;
  span?: "col-span-1" | "col-span-2" | "row-span-2";
}

interface ImageGalleryProps {
  images: ImageItem[];
  layout?: "grid" | "masonry" | "carousel";
  className?: string;
}

export function ImageGallery({ images, layout = "grid", className }: ImageGalleryProps) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const openLightbox = (index: number) => {
    setCurrentIndex(index);
    setLightboxOpen(true);
  };

  if (layout === "masonry") {
    return (
      <>
        <div className={cn("columns-1 md:columns-2 lg:columns-3 gap-4 space-y-4 my-12", className)}>
          {images.map((img, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="break-inside-avoid relative group rounded-xl overflow-hidden bg-secondary/20 cursor-zoom-in"
              onClick={() => openLightbox(idx)}
            >
              <img 
                src={img.src} 
                alt={img.alt} 
                className="w-full h-auto transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                <ZoomIn className="text-white w-8 h-8 drop-shadow-lg" />
              </div>
              {img.caption && (
                <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <p className="text-white text-sm font-medium">{img.caption}</p>
                </div>
              )}
            </motion.div>
          ))}
        </div>
        <Lightbox 
          images={images} 
          initialIndex={currentIndex} 
          isOpen={lightboxOpen} 
          onClose={() => setLightboxOpen(false)} 
        />
      </>
    );
  }

  return (
    <>
      <div className={cn("grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 my-12", className)}>
        {images.map((img, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: idx * 0.1 }}
            className={cn(
              "relative group rounded-xl overflow-hidden bg-secondary/20 aspect-[4/3] cursor-zoom-in",
              img.span
            )}
            onClick={() => openLightbox(idx)}
          >
            <img 
              src={img.src} 
              alt={img.alt} 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
              <ZoomIn className="text-white w-8 h-8 drop-shadow-lg" />
            </div>
            {img.caption && (
              <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <p className="text-white text-sm font-medium">{img.caption}</p>
              </div>
            )}
          </motion.div>
        ))}
      </div>
      <Lightbox 
        images={images} 
        initialIndex={currentIndex} 
        isOpen={lightboxOpen} 
        onClose={() => setLightboxOpen(false)} 
      />
    </>
  );
}
