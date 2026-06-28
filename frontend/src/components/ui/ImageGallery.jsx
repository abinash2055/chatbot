import React from 'react';
import { cn } from '../../lib/utils';
import { useInView } from 'framer-motion';
import { AspectRatio } from './aspect-ratio';

export function ImageGallery({ theme, images = [] }) {
  if (!images || images.length === 0) {
    return null;
  }

  const heroImage = images.find(img => img.isGroup);
  const otherImages = images.filter(img => !img.isGroup);

  // Distribute other images into 3 columns for masonry effect
  const columns = [[], [], []];
  otherImages.forEach((img, i) => {
    columns[i % 3].push(img);
  });

  return (
    <div className="relative flex w-full flex-col items-center justify-center py-12 px-4">
      <div className="mx-auto w-full max-w-5xl">
        {heroImage && (
          <div className="w-full mb-8">
            <AnimatedImage
              alt="Team Group"
              src={heroImage.url}
              theme={theme}
              isHero={true}
            />
          </div>
        )}
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {columns.map((colImages, colIndex) => (
            <div key={colIndex} className="flex flex-col gap-4">
              {colImages.map((image, imgIndex) => {
                // Alternating ratios for masonry look
                const isPortrait = (colIndex + imgIndex) % 2 === 0;
                const ratio = isPortrait ? 3 / 4 : 4 / 3;
                
                return (
                  <AnimatedImage
                    key={image.path}
                    alt={`Gallery Image ${imgIndex}`}
                    src={image.url}
                    theme={theme}
                    ratio={ratio}
                  />
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function AnimatedImage({ alt, src, theme, isHero, ratio }) {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: "0px 0px -100px 0px" });
  const [isLoading, setIsLoading] = React.useState(true);

  return (
    <div
      ref={ref}
      className={cn(
        "relative w-full rounded-xl overflow-hidden border transition-all duration-700",
        theme === "light" 
          ? "bg-slate-100 border-slate-200" 
          : "bg-neutral-900 border-white/5",
        isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      )}
      style={!isHero ? { aspectRatio: ratio } : {}}
    >
      <img
        alt={alt}
        src={src}
        className={cn(
          'w-full h-full object-cover transition-all duration-1000 ease-in-out',
          isLoading ? 'opacity-0 scale-105' : 'opacity-100 scale-100'
        )}
        onLoad={() => setIsLoading(false)}
        loading="lazy"
      />
      {isLoading && (
        <div className={cn(
          "absolute inset-0 flex items-center justify-center backdrop-blur-sm",
          theme === "light" ? "bg-white/50" : "bg-neutral-900/50"
        )}>
           <div className={cn(
             "w-6 h-6 border-2 rounded-full animate-spin",
             theme === "light" ? "border-slate-200 border-t-blue-600" : "border-white/20 border-t-white/80"
           )} />
        </div>
      )}
    </div>
  );
}

export default ImageGallery;
