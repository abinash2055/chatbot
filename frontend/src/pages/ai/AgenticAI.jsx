import React from "react";
import SolutionPageLayout from "../../components/SolutionPageLayout";
import { Cpu, Workflow, GitMerge, MessageSquare, Zap, Layout } from "lucide-react";
import { motion } from "framer-motion";

const AgenticAI = ({ theme }) => {
  const isDark = theme === "dark";

  return (
    <SolutionPageLayout 
      label="Autonomous Systems"
      headline="Agentic Intelligence Orchestration"
      description="Developing autonomous AI agents engineered to reason, plan, and execute multi-step enterprise workflows with industrial-grade precision."
      layoutVariant="centered"
      theme={theme}
      status={true}
      highlights={[
        {
          title: "Autonomous Reasoning",
          description: "Cognitive architectures that plan and execute complex tasks without human intervention.",
          points: [
            "Dynamic goal decomposition and sub-task planning",
            "Self-correction and iterative error handling",
            "Persistent memory for long-running processes",
            "Context-aware decision making in real-time"
          ]
        },
        {
          title: "Workflow Automation",
          description: "Seamless orchestration of cross-platform tasks through intelligent agent tool-use.",
          points: [
            "Bespoke tool and API integration layers",
            "Automated multi-step process execution",
            "Human-in-the-loop governance and checkpoints",
            "Comprehensive audit trails for every action"
          ]
        },
        {
          title: "Safety & Scale",
          description: "Industrial-grade security protocols for safe and scalable agent deployment.",
          points: [
            "Strict capability boundaries and sandbox execution",
            "Enterprise-grade data privacy and encryption",
            "Adversarial behavior monitoring and prevention",
            "Transparent and explainable reasoning paths"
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
          {/* Legend / Process Steps */}
          <div style={{ display: "flex", justifyContent: "center", gap: "1.5rem", marginBottom: "3rem" }}>
            {[
              { label: "REASON", color: "var(--brand)" },
              { label: "PLAN", color: "var(--accent)" },
              { label: "EXECUTE", color: "#22c55e" },
              { label: "REFLECT", color: "#f59e0b" }
            ].map((step, i) => (
              <motion.div 
                key={i}
                animate={{ opacity: [0.4, 1, 0.4] }}
                transition={{ duration: 4, delay: i * 1, repeat: Infinity }}
                style={{ display: "flex", alignItems: "center", gap: "6px" }}
              >
                <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: step.color }} />
                <span style={{ fontSize: "0.6rem", fontWeight: 800, letterSpacing: "0.1em", color: isDark ? "var(--text-secondary)" : "rgba(0,0,0,0.5)" }}>{step.label}</span>
              </motion.div>
            ))}
          </div>

          <div style={{ flex: 1, position: "relative", display: "flex", alignItems: "center", justifyContent: "center" }}>
            {/* The Agentic Loop Circuit */}
            <svg viewBox="0 0 400 200" style={{ width: "100%", height: "100%", overflow: "visible" }}>
              {/* Main Path */}
              <motion.path
                d="M 50 100 Q 125 20 200 100 T 350 100"
                fill="none" stroke="var(--border-subtle)" strokeWidth="2" strokeDasharray="5,5"
              />
              
              {/* Sequential Progress Glows */}
              {[0, 1, 2, 3].map((i) => (
                <motion.circle
                  key={i}
                  r="4"
                  fill={["var(--brand)", "var(--accent)", "#22c55e", "#f59e0b"][i]}
                  animate={{ 
                    opacity: [0, 1, 0],
                    scale: [1, 1.5, 1],
                    cx: [50 + i * 100],
                    cy: [100 + (i % 2 === 0 ? -30 : 30)]
                  }}
                  transition={{ duration: 2, delay: i * 0.5, repeat: Infinity }}
                />
              ))}

              {/* Dynamic Connection lines */}
              <motion.line 
                x1="200" y1="100" x2="350" y2="100" 
                stroke="var(--brand)" strokeWidth="1" opacity="0.2"
                animate={{ strokeDashoffset: [20, 0] }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              />
            </svg>

            {/* Central Decision Hub */}
            <div style={{ 
              position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)",
              width: "100px", height: "100px", background: "var(--bg-card)", border: "1px solid var(--brand)",
              borderRadius: "20px", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 10,
              boxShadow: "0 20px 50px rgba(0,0,0,0.5)"
            }}>
              <Cpu size={32} color="var(--brand)" />
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                style={{ position: "absolute", inset: "-10px", border: "1px dashed var(--brand)", borderRadius: "25px", opacity: 0.2 }}
              />
            </div>

            {/* Step Nodes */}
            {[
              { icon: <MessageSquare size={16} />, pos: { top: "10%", left: "20%" }, color: "var(--brand)" },
              { icon: <Workflow size={16} />, pos: { top: "10%", right: "20%" }, color: "var(--accent)" },
              { icon: <Zap size={16} />, pos: { bottom: "10%", right: "20%" }, color: "#22c55e" },
              { icon: <Layout size={16} />, pos: { bottom: "10%", left: "20%" }, color: "#f59e0b" }
            ].map((node, i) => (
              <motion.div
                key={i}
                animate={{ y: [0, -10, 0], opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 3, delay: i * 0.7, repeat: Infinity }}
                style={{
                  position: "absolute", ...node.pos,
                  width: "40px", height: "40px", background: "var(--bg-card)", border: `1px solid ${node.color}`,
                  borderRadius: "10px", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 5
                }}
              >
                {React.cloneElement(node.icon, { color: node.color })}
              </motion.div>
            ))}
          </div>
        </div>
      }
    />
  );
};

export default AgenticAI;
