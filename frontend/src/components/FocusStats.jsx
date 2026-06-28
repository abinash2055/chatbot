import React from "react";
import { SiOpenai } from "react-icons/si";
import { motion } from "framer-motion";
import GenAI from "../assets/componentimages/genai.png";
import chatbot from "../assets/componentimages/chatbot.png";
import rag from "../assets/componentimages/rag.png"
import agenticAI from "../assets/componentimages/agentic_ai.png"
import ourProduct from "../assets/componentimages/our_product.png"

import domainHosting from "../assets/componentimages/domain_hosting.png"
const statsData = [
  {
    title: "Our Products",
    desc: "Enterprise-grade scalable products.",
icon:ourProduct
  },
  {
    title: "RAG System",
    desc: "Context-aware AI powered by retrieval + generation..",
   icon:rag
  },
  {
    title: "Chatbot Integration",
    desc: "Seamless AI chatbot integration for automated interactions.",
   icon:chatbot
  },
  {
    title: "Domain Hosting",
    desc: "Secure and fast hosting.",
   icon:domainHosting
  },
  {
    title: "GenAI",
    desc: "AI-powered content generation for text, images, and more.",
    icon:GenAI
  },
  {
    title: "Agentic AI",
    desc: "Autonomous AI systems that plan, decide, and act.",
    icon:agenticAI
  },
];

const StatCard = ({ title, desc, value, icon, side, delay }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
      className={`focus-bubble-card ${side}`}
    >
      <div className="card-content-wrapper">
        {side === "left" ? (
          <>
            <div className="text-content">
              <h4>{title}</h4>
              <p>{desc}</p>
            </div>
            <div className="value-circle">
              {icon ? (
                <img src={icon} alt={title} style={{ width: 52, height: 52, objectFit: "contain" }} />
              ) : (
                <span>{value}</span>
              )}
            </div>
          </>
        ) : (
          <>
            <div className="value-circle">
              {icon ? (
                <img src={icon} alt={title} style={{ width: 52, height: 52, objectFit: "contain" }} />
              ) : (
                <span>{value}</span>
              )}
            </div>
            <div className="text-content">
              <h4>{title}</h4>
              <p>{desc}</p>
            </div>
          </>
        )}
      </div>
      <div className="card-pointer" />
    </motion.div>
  );
};

const ConnectionLine = ({ angle, radius, delay }) => {
  const rad = (angle * Math.PI) / 180;
  const x2 = Math.cos(rad) * radius;
  const y2 = Math.sin(rad) * radius;

  return (
    <g opacity="0.4">
      {/* Pulse dots removed per request */}
    </g>
  );
};

const FocusStats = ({ theme }) => {
  // Hexagonal positions (angles in degrees)
  // Re-ordered to match specific layout requests: Software Left (180), Hosting Right (0)
  const angles = [30, 330, 180, 0, 210, 150];
  const radiusValue = 330; // Spread out more

  return (
    <section className="focus-stats-v2">
      <div className="container">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="section-header"
        >
          <h2 className="section-title">Driving Digital Excellence</h2>
          <p className="section-subtitle">
            ASI Tech is a technology solutions company helping organizations accelerate digital transformation through innovative, scalable, and secure technology solutions — from custom software to AI-powered systems.
          </p>
        </motion.div>

        <div className="focus-hex-layout">
          {/* Middle Hub - Absolute Centered */}
          <div className="hub-center-container">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8 }}
              className="hub-main"
            >
              {/* Image-Style Dotted Ring */}
              <div className="hub-dotted-ring">
                {[0, 60, 120, 180, 240, 300].map(angle => (
                  <div 
                    key={angle} 
                    className="hub-node-dot" 
                    style={{ transform: `rotate(${angle}deg) translate(85px)` }} 
                  />
                ))}
              </div>
              
              <div className="hub-core-v3">
                <div className="hub-text">
                  <span className="brand-main">ASI TECH</span>
                  <span className="focus-sub">CORE FOCUS</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* SVG Connection Lines */}
          <svg className="connection-svg" viewBox="-400 -400 800 800">
            {angles.map((angle, i) => (
              <ConnectionLine key={i} angle={angle} radius={radiusValue} delay={0.2 + i * 0.1} />
            ))}
          </svg>

          {/* Hexagonal Cards */}
          <div className="hex-cards-container">
            {statsData.map((stat, i) => {
              const angle = angles[i];
              const isLeft = angle > 90 && angle < 270;
              const side = isLeft ? "left" : "right";

              return (
                <div
                  key={stat.title}
                  className="hex-item"
                  style={{
                    "--angle": `${angle}deg`,
                    "--radius": `${radiusValue}px`
                  }}
                >
                  <StatCard {...stat} side={side} delay={0.1 * i} />
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <style>{`
        .focus-stats-v2 {
          background: var(--bg);
          padding: 2rem 1.5rem;
          position: relative;
          overflow: hidden;
          font-family: var(--font-sans);
          transition: background 0.3s ease;
        }

        .focus-stats-v2 .container {
          max-width: 1400px;
          margin: 0 auto;
        }

        .focus-stats-v2 .section-header {
          text-align: center;
          margin-bottom: 0.5rem;
        }

        .section-subtitle {
          color: var(--text-secondary);
          font-size: 1.05rem;
          max-width: 650px;
          margin: 0.5rem auto 0;
          line-height: 1.5;
          opacity: 0.85;
        }

        .focus-hex-layout {
          position: relative;
          height: 520px; // Compact height
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .connection-svg {
          position: absolute;
          width: 800px;
          height: 800px;
          pointer-events: none;
          z-index: 0;
          opacity: 0.6;
        }

        .hex-cards-container {
          position: absolute;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          pointer-events: none;
        }

        .hex-item {
          position: absolute;
          pointer-events: auto;
          transform: 
            rotate(var(--angle)) 
            translate(var(--radius)) 
            rotate(calc(-1 * var(--angle)));
          width: 310px;
        }

        /* Bubble Card Styles */
        .focus-bubble-card {
          position: relative;
          background: var(--bg-card);
          border-radius: 40px;
          padding: 0.35rem;
          width: 100%;
          box-shadow: var(--shadow-md);
          border: 1px solid var(--border);
          transition: all 0.4s var(--ease-out-expo);
          overflow: hidden;
        }

        .focus-bubble-card::after {
          content: "";
          position: absolute;
          inset: 0;
          background: radial-gradient(circle at var(--mouse-x, 50%) var(--mouse-y, 50%), var(--card-spotlight), transparent 60%);
          opacity: 0;
          transition: opacity 0.4s ease;
          pointer-events: none;
        }

          .focus-bubble-card:hover {
          transform: scale(1.02);
          border-color: var(--accent);
          box-shadow: var(--shadow-lg), 0 0 20px var(--accent-glow);
          z-index: 10;
        }

        .focus-bubble-card:hover::after {
          opacity: 1;
        }

        .card-content-wrapper {
          display: flex;
          align-items: center;
          gap: 1.25rem;
          padding: 0.4rem 1.25rem;
        }

        .value-circle {
          width: 85px;
          height: 85px;
          background: var(--brand);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        }

        .value-circle span {
          color: #fff;
          font-size: 1.5rem;
          font-weight: 800;
        }

        .text-content { flex-grow: 1; }
        .focus-bubble-card.left .text-content { text-align: right; }
        .focus-bubble-card.right .text-content { text-align: left; }

        .text-content h4 {
          color: var(--text-primary);
          font-size: 1.15rem;
          font-weight: 700;
          margin: 0 0 0.2rem 0;
          font-family: var(--font-heading);
        }

        .text-content p {
          color: var(--text-secondary);
          font-size: 0.8rem;
          margin: 0;
          line-height: 1.4;
        }

        /* The Pointer / Beak */
        .card-pointer {
          position: absolute;
          top: 50%;
          width: 30px;
          height: 30px;
          background: var(--bg-card-alt);
          z-index: -1;
          transform: translateY(-50%) rotate(45deg);
          border-radius: 4px;
          transition: background 0.4s ease;
        }

        .focus-bubble-card:hover .card-pointer {
          background: var(--brand-dim);
        }

        .focus-bubble-card.left .card-pointer {
          right: -12px;
          border-top: 1px solid var(--border-subtle);
          border-right: 1px solid var(--border-subtle);
        }

        .focus-bubble-card.right .card-pointer {
          left: -12px;
          border-bottom: 1px solid var(--border-subtle);
          border-left: 1px solid var(--border-subtle);
        }

        /* Hub Styles (Updated to match requested image) */
        .hub-center-container { 
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          z-index: 5; 
        }
        .hub-main {
          position: relative;
          width: 200px;
          height: 200px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .hub-core-v3 {
          width: 140px;
          height: 140px;
          background: var(--brand-deep);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          text-align: center;
          z-index: 5;
          box-shadow: 0 0 40px rgba(0, 210, 255, 0.2);
          border: 1px solid rgba(255,255,255,0.1);
        }

        .hub-text { display: flex; flex-direction: column; color: #fff; }
        .brand-main { font-size: 1.1rem; font-weight: 800; letter-spacing: 0.05em; color: var(--accent); }
        .focus-sub { font-size: 0.6rem; font-weight: 700; opacity: 0.8; color: #fff; }

        .hub-dotted-ring {
          position: absolute;
          inset: 15px;
          border: 2px dotted var(--accent-glow);
          border-radius: 50%;
          animation: spin 60s linear infinite;
        }

        .hub-node-dot {
          position: absolute;
          top: calc(50% - 4px);
          left: calc(50% - 4px);
          width: 8px;
          height: 8px;
          background: var(--accent);
          border-radius: 50%;
          box-shadow: 0 0 10px var(--accent);
          border: 2px solid #fff;
        }

        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }

        @media (max-width: 1100px) {
          .focus-hex-layout { height: auto; display: flex; flex-direction: column; align-items: center; }
          .hub-center-container { position: relative; top: auto; left: auto; transform: none; margin: 0 auto 3rem; display: flex; justify-content: center; order: -1; }
          .connection-svg { display: none; }
          .hex-cards-container { position: relative; inset: auto; flex-direction: column; gap: 1.5rem; width: 100%; }
          .hex-item { position: relative; transform: none !important; width: 100%; max-width: 500px; margin: 0 auto; }
          .card-pointer { display: none; }
          .card-content-wrapper { flex-direction: column; text-align: center !important; }
          .text-content { text-align: center !important; }
        }
      `}</style>
    </section>
  );
};

export default FocusStats;
