import React from 'react';
import { motion } from 'framer-motion';

// Team Images
import ceoImg from "../assets/CEO.jpeg";
import mdImg from "../assets/MD.jpeg";
import seniorImg from "../assets/SENIOR.jpeg";
// Component Images for filling slots
import softwareImg from "../assets/componentimages/Softwaredevelopement.png";
import ecommerceImg from "../assets/componentimages/Ecommerce.png";
import logisticsImg from "../assets/componentimages/Logistics.png";

const ZoomParallax = () => {
  const images = [
    { src: ceoImg, alt: "Hemant Sharma - CEO" },
    { src: mdImg, alt: "Asmita Adhikari - Managing Director" },
    { src: seniorImg, alt: "Rupesh Bajracharya - Senior Developer" },
    { src: softwareImg, alt: "Engineering" },
    { src: logisticsImg, alt: "Operations" },
    { src: ecommerceImg, alt: "Strategy" },
    { src: mdImg, alt: "Team" },
  ];

  const positions = [
    // index 0: center hero — default (no override)
    {},
    // index 1: top-left wide
    { top: '-20vh', left: '5vw', height: '20vh', width: '22vw' },
    // index 2: top far-left tall
    { top: '-8vh', left: '-18vw', height: '30vh', width: '14vw' },
    // index 3: center-right
    { top: '0', left: '18vw', height: '16vh', width: '16vw' },
    // index 4: bottom-left
    { top: '18vh', left: '5vw', height: '16vh', width: '14vw' },
    // index 5: bottom far-left
    { top: '18vh', left: '-16vw', height: '16vh', width: '20vw' },
    // index 6: bottom-right small
    { top: '14vh', left: '17vw', height: '10vh', width: '10vw' },
  ];

  return (
    <div style={{ position: 'relative', height: '100vh', width: '100%', overflow: 'hidden', background: 'var(--bg)' }}>
      <div
        style={{
          position: 'relative',
          height: '100%',
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {images.slice(0, 7).map(({ src, alt }, index) => {
          const pos = positions[index] || {};

          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              style={{
                position: 'absolute',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                zIndex: index === 0 ? 10 : 1,
              }}
            >
              <div
                style={{
                  position: 'relative',
                  height: pos.height || '16vh',
                  width: pos.width || '16vw',
                  top: pos.top || '0',
                  left: pos.left || '0',
                  borderRadius: '12px',
                  overflow: 'hidden',
                  boxShadow: 'var(--shadow-lg)',
                  border: '1px solid var(--border)',
                }}
              >
                <img
                  src={src}
                  alt={alt || `Image ${index + 1}`}
                  style={{
                    height: '100%',
                    width: '100%',
                    objectFit: 'cover',
                  }}
                />
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default ZoomParallax;
