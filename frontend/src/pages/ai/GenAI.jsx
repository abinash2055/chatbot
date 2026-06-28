import React from "react";
import SolutionPageLayout from "../../components/SolutionPageLayout";
import { Sparkles, Image as ImageIcon, FileText, Code, Share2 } from "lucide-react";
import { motion } from "framer-motion";

const GenAI = ({ theme }) => {
  const isDark = theme === "dark";

  return (
    <SolutionPageLayout 
      label="Synthesis Engine"
      headline="Industrial Generative Intelligence"
      description="Engineering high-fidelity generative systems that transform raw enterprise data into creative assets, deep insights, and automated outputs at scale."
      layoutVariant="centered"
      theme={theme}
      status={true}
      highlights={[
        {
          title: "Multi-Modal Generation",
          description: "Synthesizing content across text, image, and code formats with unified brand consistency.",
          points: [
            "Technical documentation and blog orchestration",
            "High-fidelity visual asset synthesis",
            "Automated code generation and refactoring",
            "Cross-format state and style synchronization"
          ]
        },
        {
          title: "Prompt Engineering",
          description: "Sophisticated prompt orchestration layers for predictable and high-quality AI outputs.",
          points: [
            "Dynamic template-driven prompt chaining",
            "Few-shot learning and context injection",
            "Output validation and structural formatting",
            "Human-verified feedback loop integration"
          ]
        },
        {
          title: "Enterprise Automation",
          description: "Integrating generative pipelines directly into your core business operations.",
          points: [
            "Bulk content production via API pipelines",
            "Automated social and marketing orchestration",
            "Insight extraction from unstructured data",
            "Custom model fine-tuning for brand voice"
          ]
        }
      ]}
      visualElement={
        <div className="visual-container card-glass" style={{ 
          height: "450px", 
          display: "flex", 
          flexDirection: "column", 
          overflow: "hidden", 
          padding: "2rem",
          background: isDark ? "rgba(11, 19, 43, 0.4)" : "rgba(255, 255, 255, 0.6)",
          border: "1px solid var(--border-subtle)"
        }}>
          {/* Header */}
          <div style={{ display: "flex", justifyContent: "center", gap: "1.5rem", marginBottom: "3rem" }}>
            {[
              { label: "PROMPT", color: "var(--brand)" },
              { label: "SYNTHESIZE", color: "var(--accent)" },
              { label: "ARTIFACT", color: "#22c55e" }
            ].map((step, i) => (
              <motion.div 
                key={i}
                animate={{ opacity: [0.4, 1, 0.4] }}
                transition={{ duration: 3, delay: i * 0.5, repeat: Infinity }}
                style={{ display: "flex", alignItems: "center", gap: "6px" }}
              >
                <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: step.color }} />
                <span style={{ fontSize: "0.6rem", fontWeight: 800, letterSpacing: "0.1em", color: isDark ? "var(--text-secondary)" : "rgba(0,0,0,0.5)" }}>{step.label}</span>
              </motion.div>
            ))}
          </div>

          <div style={{ flex: 1, position: "relative", display: "flex", alignItems: "center", justifyContent: "center" }}>
            {/* Background Stream */}
            <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.1 }}>
              {[...Array(5)].map((_, i) => (
                <motion.line
                  key={i}
                  x1="-20%" y1={`${20 + i * 15}%`}
                  x2="120%" y2={`${20 + i * 15}%`}
                  stroke="var(--brand)"
                  strokeWidth="1"
                  animate={{ x1: ["-20%", "20%"], x2: ["100%", "140%"] }}
                  transition={{ duration: 5 + i, repeat: Infinity, ease: "linear" }}
                />
              ))}
            </svg>

            {/* Central Synthesis Core */}
            <motion.div
              animate={{ 
                scale: [1, 1.05, 1],
                boxShadow: [
                  "0 0 20px rgba(0, 212, 255, 0.2)",
                  "0 0 60px rgba(0, 212, 255, 0.4)",
                  "0 0 20px rgba(0, 212, 255, 0.2)"
                ]
              }}
              transition={{ duration: 4, repeat: Infinity }}
              style={{
                width: "120px",
                height: "120px",
                background: "var(--bg-card)",
                border: "2px solid var(--accent)",
                borderRadius: "30px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                zIndex: 10,
                position: "relative"
              }}
            >
              <Sparkles size={40} color="var(--accent)" />
              <motion.div 
                animate={{ rotate: -360 }}
                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                style={{ position: "absolute", inset: "-15px", border: "1px dashed var(--accent)", borderRadius: "35px", opacity: 0.3 }}
              />
            </motion.div>

            {/* Artifact Nodes */}
            {[
              { icon: <FileText size={20} />, angle: -45, label: "TEXT" },
              { icon: <ImageIcon size={20} />, angle: 45, label: "IMAGE" },
              { icon: <Code size={20} />, angle: 180, label: "CODE" }
            ].map((node, i) => (
              <motion.div
                key={i}
                animate={{ 
                  y: [0, -10, 0],
                  x: [0, i % 2 === 0 ? 5 : -5, 0]
                }}
                transition={{ duration: 4, delay: i * 0.8, repeat: Infinity }}
                style={{
                  position: "absolute",
                  transform: `rotate(${node.angle}deg) translate(120px) rotate(-${node.angle}deg)`,
                  width: "50px", height: "50px", background: "var(--bg-card)", border: "1px solid var(--border)",
                  borderRadius: "14px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "4px", zIndex: 5
                }}
              >
                {node.icon}
                <span style={{ fontSize: "0.5rem", fontWeight: 800, opacity: 0.5 }}>{node.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      }
    />
  );
};

export default GenAI;
