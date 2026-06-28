import React from "react";
import SolutionPageLayout from "../../components/SolutionPageLayout";
import { Brain, Cpu, Zap } from "lucide-react";
import { motion } from "framer-motion";

const AISolutions = () => {
  return (
    <SolutionPageLayout
      label="Artificial Intelligence"
      headline="AI Solutions That Automate Business Operations"
      description="Modern AI systems built for intelligent automation, advanced analytics, and business transformation."
      layoutVariant="glass"
      status={true}
      highlights={[
        {
          title: "AI Automation",
          description: "Intelligent process automation that significantly reduces manual operational overhead.",
          points: [
            "Automated document processing and extraction",
            "Smart scheduling and task orchestration",
            "Anomaly detection and alert routing",
            "Workflow triggers based on real-time data events"
          ]
        },
        {
          title: "Smart Analytics",
          description: "Predictive insights powered by machine learning to drive better business decisions.",
          points: [
            "Predictive forecasting models for sales and demand",
            "Customer behavior segmentation and profiling",
            "Automated report generation and distribution",
            "Natural language query interface for data"
          ]
        },
        {
          title: "AI Assistants",
          description: "Natural language agents designed to handle customer queries and internal workflows.",
          points: [
            "Context-aware multi-turn conversation support",
            "Escalation to human agents when needed",
            "Multi-language support and translation",
            "Integration with CRM and helpdesk systems"
          ]
        }
      ]}
      visualElement={
        <div className="visual-container" style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
          <motion.div
            animate={{
              boxShadow: [
                "0 0 20px rgba(59, 130, 246, 0.2)",
                "0 0 50px rgba(59, 130, 246, 0.5)",
                "0 0 20px rgba(59, 130, 246, 0.2)"
              ]
            }}
            transition={{ duration: 3, repeat: Infinity }}
            style={{
              width: "150px", height: "150px", borderRadius: "50%",
              background: "radial-gradient(circle, var(--brand) 0%, transparent 70%)",
              display: "flex", alignItems: "center", justifyContent: "center",
              border: "1px solid var(--brand)"
            }}
          >
            <Brain size={60} color="#fff" />
          </motion.div>
          {/* Floating particles */}
          {[1, 2, 3, 4, 5].map(i => (
            <motion.div
              key={i}
              animate={{
                y: [0, -30 * i, 0],
                x: [0, (i % 2 === 0 ? 30 : -30) * i, 0],
                opacity: [0.2, 0.5, 0.2]
              }}
              transition={{ duration: 4 + i, repeat: Infinity }}
              style={{
                position: "absolute", width: "6px", height: "6px",
                background: "var(--brand)", borderRadius: "50%", filter: "blur(2px)"
              }}
            />
          ))}
        </div>
      }
    />
  );
};

export default AISolutions;
