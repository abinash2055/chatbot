import React from "react";
import { motion } from "framer-motion";

/**
 * PremiumCard Component
 * 
 * A futuristic, enterprise-grade card system.
 * 
 * Variants:
 * - default: Standard content card
 * - feature: Card with icon and accent
 * - stats: Card optimized for data/numbers
 * - service: Card for service listings
 * - info: Minimal info card
 */
const PremiumCard = ({
  children,
  variant = "default",
  className = "",
  style = {},
  onClick,
  hoverEffect = true,
  glow = true,
  padding = "2rem",
  borderRadius,
  as = "div",
  ...props
}) => {
  const isClickable = !!onClick;
  const cardRef = React.useRef(null);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    cardRef.current.style.setProperty("--mouse-x", `${x}%`);
    cardRef.current.style.setProperty("--mouse-y", `${y}%`);
  };

  const MotionComponent = motion[as] || motion.div;

  return (
    <MotionComponent
      ref={cardRef}
      onMouseMove={handleMouseMove}
      whileHover={hoverEffect ? { scale: 1.015 } : {}}
      transition={{ duration: 0.5, ease: [0.25, 1, 0.5, 1] }}
      onClick={onClick}
      style={{
        position: "relative",
        background: "var(--premium-card-bg)",
        borderRadius: borderRadius || "var(--card-radius)",
        padding: padding,
        cursor: isClickable ? "pointer" : "default",
        overflow: "hidden",
        ...style,
      }}
      className={`premium-card card card-border-glow ${variant}-variant ${className}`}
      {...props}
    >
      {/* Inner Glow Layer */}
      <div className="premium-card-inner-border" />

      {/* Dynamic Glow Effect */}
      {glow && (
        <div
          style={{
            position: "absolute",
            top: "-20%",
            right: "-20%",
            width: "60%",
            height: "60%",
            background: "var(--premium-card-glow)",
            filter: "blur(80px)",
            borderRadius: "50%",
            pointerEvents: "none",
            zIndex: 0,
            opacity: 0.6,
          }}
          className="premium-card-glow"
        />
      )}

      {/* Content wrapper */}
      <div style={{ position: "relative", zIndex: 2 }}>
        {children}
      </div>

      <style>{`
        .premium-card {
          border: 1px solid var(--premium-card-border);
          box-shadow: 0 4px 20px -5px rgba(0,0,0,0.1);
        }
        .premium-card-inner-border {
          position: absolute;
          inset: 4px;
          border-radius: inherit;
          border: 1px solid var(--premium-card-border);
          opacity: 0.4;
          pointer-events: none;
          z-index: 1;
        }
        .premium-card:hover {
          border-color: var(--brand-mid);
        }
      `}</style>
    </MotionComponent>
  );
};

// Sub-components for specific variants
export const CardIcon = ({ children, color = "var(--brand)", variant = "hexagon" }) => {
  if (variant === "chip") {
    return (
      <div style={{
        width: "fit-content",
        padding: "0.5rem 1rem",
        background: `${color}10`,
        backdropFilter: "blur(4px)",
        borderRadius: "99px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        marginBottom: "1.5rem",
        color: color,
        border: `1px solid ${color}20`,
        boxShadow: `0 0 15px ${color}10`
      }}>
        {children}
      </div>
    );
  }

  // Default Hexagon / Modern Holder
  return (
    <div style={{
      width: "56px",
      height: "56px",
      position: "relative",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      marginBottom: "1.75rem",
      color: color,
    }}>
      <div style={{
        position: "absolute",
        inset: 0,
        background: `linear-gradient(135deg, ${color}25, transparent)`,
        borderRadius: "16px",
        transform: "rotate(45deg)",
        border: `1px solid ${color}30`,
      }} />
      <div style={{ position: "relative", zIndex: 1 }}>
        {children}
      </div>
    </div>
  );
};

export const CardTitle = ({ children, style = {} }) => (
  <h3 style={{
    fontSize: "1.35rem",
    fontWeight: 700,
    marginBottom: "0.875rem",
    color: "var(--text-primary)",
    fontFamily: "var(--font-heading)",
    letterSpacing: "-0.02em",
    ...style
  }}>
    {children}
  </h3>
);

export const CardDescription = ({ children, style = {} }) => (
  <p style={{
    fontSize: "0.95rem",
    lineHeight: 1.6,
    color: "var(--text-secondary)",
    margin: 0,
    ...style
  }}>
    {children}
  </p>
);

export default PremiumCard;
