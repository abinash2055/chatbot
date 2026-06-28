import React from "react";
import { motion } from "framer-motion";
import { Rocket, ShieldAlert } from "lucide-react";

const StatusTag = ({ status, style = {} }) => {
  if (!status) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        type: "spring",
        stiffness: 260,
        damping: 20,
        delay: 0.2
      }}
      style={{
        position: "relative",
        zIndex: 200,
        pointerEvents: "auto",
        margin: "0 auto 2rem",
        width: "fit-content",
        ...style
      }}
      className="floating-status-bar"
    >
      <div className="status-bar-inner">
        <div className="status-glow-left" />

        <div style={{ display: "flex", gap: "1.25rem", alignItems: "center", flexWrap: "wrap" }}>
          <div className="status-indicator">
            <div className="live-dot" />
            <span style={{
              fontSize: "0.75rem",
              fontWeight: 800,
              textTransform: "uppercase",
              letterSpacing: "0.1em",
              color: "#ef4444"
            }}>
              {status}
            </span>
          </div>

          <div className="status-divider" />

          <p style={{
            fontSize: "0.85rem",
            margin: 0,
            lineHeight: 1.5,
            fontWeight: 500,
            color: "var(--text-secondary)",
          }}>
            In Progress. Stay tuned
          </p>

          <Rocket size={16} className="rocket-icon" style={{ color: "#ef4444" }} />
        </div>
      </div>

      <style>{`
        .status-bar-inner {
          padding: 0.6rem 1.25rem;
          background: var(--glass-bg);
          backdrop-filter: blur(20px) saturate(1.8);
          -webkit-backdrop-filter: blur(20px) saturate(1.8);
          border: 1px solid rgba(239, 68, 68, 0.2);
          border-radius: 100px;
          box-shadow: 
            0 4px 20px rgba(0, 0, 0, 0.05),
            inset 0 0 0 1px rgba(255, 255, 255, 0.05);
          position: relative;
          overflow: hidden;
          transition: all 0.3s ease;
        }

        .floating-status-bar:hover .status-bar-inner {
          border-color: rgba(239, 68, 68, 0.4);
          box-shadow: 0 10px 30px rgba(239, 68, 68, 0.1);
        }

        .status-glow-left {
          position: absolute;
          top: 0;
          left: 0;
          width: 60px;
          height: 100%;
          background: linear-gradient(90deg, rgba(239, 68, 68, 0.1) 0%, transparent 100%);
          pointer-events: none;
        }

        .status-indicator {
          display: flex;
          align-items: center;
          gap: 10px;
          background: rgba(239, 68, 68, 0.05);
          padding: 0.4rem 0.8rem;
          margin: -0.4rem -0.8rem;
          border-radius: 100px;
        }

        .status-divider {
          width: 1px;
          height: 16px;
          background: rgba(239, 68, 68, 0.2);
        }

        .rocket-icon {
          animation: rocket-float 3s infinite ease-in-out;
        }

        @keyframes rocket-float {
          0%, 100% { transform: translate(0, 0) rotate(0deg); }
          50% { transform: translate(2px, -2px) rotate(10deg); }
        }

        .live-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #ef4444;
          box-shadow: 0 0 10px #ef4444;
          animation: dot-pulse 2s infinite ease-in-out;
        }

        @keyframes dot-pulse {
          0% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.5); opacity: 0.5; }
          100% { transform: scale(1); opacity: 1; }
        }

        @media (max-width: 900px) {
          .floating-status-bar {
            position: relative !important;
            top: 15px !important;
            left: 0 !important;
            margin: 0 auto 2rem !important;
            width: calc(100% - 40px) !important;
          }
          .status-bar-inner {
            padding: 0.75rem 1rem;
            border-radius: 15px;
          }
          .status-bar-inner p {
            white-space: normal !important;
            font-size: 0.75rem !important;
          }
        }
      `}</style>
    </motion.div>
  );
};

export default StatusTag;
