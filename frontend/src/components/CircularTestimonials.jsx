import React, {
  useEffect,
  useRef,
  useState,
  useMemo,
  useCallback,
} from "react";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import OptimizedImage from "./OptimizedImage";

function calculateGap(width) {
  const minWidth = 1024;
  const maxWidth = 1456;
  const minGap = 60;
  const maxGap = 86;

  // Extra small screens
  if (width < 640) return 40;

  if (width <= minWidth) return minGap;
  if (width >= maxWidth)
    return Math.max(minGap, maxGap + 0.06018 * (width - maxWidth));
  return minGap + (maxGap - minGap) * ((width - minWidth) / (maxWidth - minWidth));
}

export const CircularTestimonials = ({
  testimonials,
  autoplay = true,
  theme = "dark",
}) => {
  // State
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoverPrev, setHoverPrev] = useState(false);
  const [hoverNext, setHoverNext] = useState(false);
  const [containerWidth, setContainerWidth] = useState(1200);

  const imageContainerRef = useRef(null);
  const autoplayIntervalRef = useRef(null);

  const testimonialsLength = useMemo(() => testimonials.length, [testimonials]);
  const activeTestimonial = useMemo(
    () => testimonials[activeIndex],
    [activeIndex, testimonials]
  );

  // Responsive gap calculation
  useEffect(() => {
    function handleResize() {
      if (imageContainerRef.current) {
        setContainerWidth(imageContainerRef.current.offsetWidth);
      }
    }
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Autoplay
  useEffect(() => {
    if (autoplay) {
      autoplayIntervalRef.current = setInterval(() => {
        setActiveIndex((prev) => (prev + 1) % testimonialsLength);
      }, 3000);
    }
    return () => {
      if (autoplayIntervalRef.current) clearInterval(autoplayIntervalRef.current);
    };
  }, [autoplay, testimonialsLength]);

  // Keyboard navigation
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [activeIndex, testimonialsLength]);

  // Navigation handlers
  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % testimonialsLength);
    if (autoplayIntervalRef.current) clearInterval(autoplayIntervalRef.current);
  }, [testimonialsLength]);

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + testimonialsLength) % testimonialsLength);
    if (autoplayIntervalRef.current) clearInterval(autoplayIntervalRef.current);
  }, [testimonialsLength]);

  // Compute transforms for each image
  function getImageStyle(index) {
    const gap = calculateGap(containerWidth);
    const maxStickUp = gap * 0.8;
    const isActive = index === activeIndex;
    const isLeft = (activeIndex - 1 + testimonialsLength) % testimonialsLength === index;
    const isRight = (activeIndex + 1) % testimonialsLength === index;

    if (isActive) {
      return {
        zIndex: 3,
        opacity: 1,
        pointerEvents: "auto",
        transform: `translateX(0px) translateY(0px) scale(1) rotateY(0deg)`,
        transition: "all 0.8s cubic-bezier(.4,2,.3,1)",
      };
    }
    if (isLeft) {
      return {
        zIndex: 2,
        opacity: 1,
        pointerEvents: "auto",
        transform: `translateX(-${gap}px) translateY(-${maxStickUp}px) scale(0.85) rotateY(15deg)`,
        transition: "all 0.8s cubic-bezier(.4,2,.3,1)",
      };
    }
    if (isRight) {
      return {
        zIndex: 2,
        opacity: 1,
        pointerEvents: "auto",
        transform: `translateX(${gap}px) translateY(-${maxStickUp}px) scale(0.85) rotateY(-15deg)`,
        transition: "all 0.8s cubic-bezier(.4,2,.3,1)",
      };
    }
    return {
      zIndex: 1,
      opacity: 0,
      pointerEvents: "none",
      transition: "all 0.8s cubic-bezier(.4,2,.3,1)",
    };
  }

  const quoteVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 },
  };

  return (
    <section className="section-pad" style={{ background: "var(--bg-subtle)" }}>
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center">
          {/* Images */}
          <div className="relative w-full h-[18rem] md:h-[24rem] perspective-[1000px]" ref={imageContainerRef}>
            {testimonials.map((testimonial, index) => (
              <OptimizedImage
                key={testimonial.src}
                src={testimonial.src}
                alt={testimonial.name}
                width="100%"
                height="100%"
                borderRadius="1.5rem"
                objectPosition="top"
                style={{
                  ...getImageStyle(index),
                  position: "absolute",
                  boxShadow: "var(--shadow-2xl)",
                  border: "1px solid rgba(255,255,255,0.1)"
                }}
              />
            ))}
          </div>

          {/* Content */}
          <div className="flex flex-col justify-between h-full py-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                variants={quoteVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                transition={{ duration: 0.3, ease: "easeInOut" }}
              >
                <h3
                  style={{ color: "var(--text-primary)", fontSize: "2rem", fontWeight: 700, fontFamily: "var(--font-heading)" }}
                  className="mb-1"
                >
                  {activeTestimonial.name}
                </h3>
                <p
                  style={{ color: "var(--brand)", fontSize: "1rem", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase" }}
                  className="mb-8"
                >
                  {activeTestimonial.designation}
                </p>
                <motion.div
                  style={{ color: "var(--text-secondary)", fontSize: "1.25rem", lineHeight: 1.8, fontStyle: "italic" }}
                  className="relative"
                >
                  <span className="absolute -left-6 -top-4 text-6xl opacity-20 text-brand">"</span>
                  {activeTestimonial.quote}
                </motion.div>
              </motion.div>
            </AnimatePresence>

            <div className="flex gap-4 mt-12">
              <button
                className="w-12 h-12 rounded-full flex items-center justify-center cursor-pointer transition-all duration-300 border border-white/10"
                onClick={handlePrev}
                style={{
                  backgroundColor: hoverPrev ? "var(--brand)" : "var(--bg-card)",
                  color: hoverPrev ? "#fff" : "var(--text-primary)",
                  boxShadow: "var(--shadow-md)"
                }}
                onMouseEnter={() => setHoverPrev(true)}
                onMouseLeave={() => setHoverPrev(false)}
                aria-label="Previous testimonial"
              >
                <FaArrowLeft size={20} />
              </button>
              <button
                className="w-12 h-12 rounded-full flex items-center justify-center cursor-pointer transition-all duration-300 border border-white/10"
                onClick={handleNext}
                style={{
                  backgroundColor: hoverNext ? "var(--brand)" : "var(--bg-card)",
                  color: hoverNext ? "#fff" : "var(--text-primary)",
                  boxShadow: "var(--shadow-md)"
                }}
                onMouseEnter={() => setHoverNext(true)}
                onMouseLeave={() => setHoverNext(false)}
                aria-label="Next testimonial"
              >
                <FaArrowRight size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CircularTestimonials;
