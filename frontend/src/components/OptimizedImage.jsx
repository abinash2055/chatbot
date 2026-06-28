import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

/**
 * OptimizedImage Component
 * 
 * Features:
 * - Lazy loading via Intersection Observer
 * - Layout shift prevention via aspect-ratio or height/width
 * - Smooth fade-in transition
 * - Skeleton loader / placeholder state
 * - Blur-up effect (optional via placeholderSrc)
 * - Broken image fallback
 */
const OptimizedImage = ({
  src,
  alt = "",
  className = "",
  style = {},
  width,
  height,
  aspectRatio,
  placeholderSrc,
  threshold = 0.1,
  rootMargin = "50px",
  objectFit = "cover",
  objectPosition = "center",
  borderRadius = "0px",
  motionProps = {},
  ...props
}) => {
  const [isIntersecting, setIsIntersecting] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [error, setError] = useState(false);
  const imgRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsIntersecting(true);
          observer.disconnect();
        }
      },
      {
        threshold,
        rootMargin,
      }
    );

    if (imgRef.current) {
      observer.observe(imgRef.current);
    }

    return () => observer.disconnect();
  }, [threshold, rootMargin]);

  // Derived aspect ratio styling
  const containerStyle = {
    position: "relative",
    overflow: "hidden",
    width: width || "100%",
    height: height || "auto",
    aspectRatio: aspectRatio || "auto",
    borderRadius: borderRadius,
    background: "transparent", // Default to transparent
    ...style,
  };

  return (
    <div ref={imgRef} className={`optimized-image-container ${className}`} style={containerStyle}>
      {/* Blur-up Placeholder / Skeleton */}
      <AnimatePresence>
        {!isLoaded && !error && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            style={{
              position: "absolute",
              inset: 0,
              zIndex: 1,
              background: placeholderSrc ? `url(${placeholderSrc}) center/cover no-repeat` : "rgba(37, 99, 235, 0.03)",
              transform: placeholderSrc ? "scale(1.02)" : "none",
            }}
          >
            {!placeholderSrc && (
              <div
                style={{
                  width: "100%",
                  height: "100%",
                  background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.03), transparent)",
                  backgroundSize: "200% 100%",
                  animation: "skeleton-shimmer 2s infinite linear",
                }}
              />
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Actual Image */}
      {isIntersecting && (
        <motion.img
          src={src}
          alt={alt}
          decoding="async"
          initial={{ opacity: 0 }}
          animate={{
            opacity: isLoaded ? 1 : 0
          }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          onLoad={() => setIsLoaded(true)}
          onError={() => setError(true)}
          style={{
            width: "100%",
            height: "100%",
            objectFit,
            objectPosition,
            display: error ? "none" : "block",
            position: "absolute",
            top: 0,
            left: 0,
            zIndex: 0,
            willChange: "opacity"
          }}
          {...motionProps}
          {...props}
        />
      )}

      {/* Fallback for broken images */}
      {error && (
        <div style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "var(--bg-card)",
          color: "var(--text-tertiary)",
          fontSize: "0.8rem"
        }}>
          Image unavailable
        </div>
      )}

      <style>{`
        @keyframes skeleton-shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
        .optimized-image-container img {
          backface-visibility: hidden;
          -webkit-backface-visibility: hidden;
        }
      `}</style>
    </div>
  );
};

export default OptimizedImage;
