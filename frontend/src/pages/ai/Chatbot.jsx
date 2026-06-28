import React from "react";
import SolutionPageLayout from "../../components/SolutionPageLayout";
import { MessageSquare, Bot, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

const Chatbot = () => {
  return (
    <SolutionPageLayout
      label="Conversational AI"
      headline="AI Chatbots for Smarter Communication"
      description="Modern conversational AI systems designed for automated customer support and personalized engagement."
      layoutVariant="split"
      status={true}
      highlights={[
        {
          title: "Conversational AI",
          description: "Advanced dialog systems that feel natural and empathetic to your users.",
          points: [
            "Context retention across entire conversation sessions",
            "Persona and tone customization per brand",
            "Fallback handling for out-of-scope queries",
            "Rich media replies with buttons and carousels"
          ]
        },
        {
          title: "NLP Responses",
          description: "High-accuracy intent detection for reliable and helpful customer support.",
          points: [
            "Intent classification with confidence scoring",
            "Entity extraction for structured data capture",
            "Spelling correction and paraphrase handling",
            "Continuous retraining from user feedback"
          ]
        },
        {
          title: "Lead Generation",
          description: "Intelligent qualified lead capturing through automated conversational flows.",
          points: [
            "Progressive profiling through natural conversation",
            "Automated lead scoring and CRM push",
            "Meeting scheduling and calendar booking",
            "Follow-up sequences via email and WhatsApp"
          ]
        }
      ]}
      visualElement={
        <div className="visual-container" style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{
            width: "100%",
            maxWidth: "320px",
            height: "400px",
            background: "var(--bg-card)",
            borderRadius: "24px",
            border: "1px solid var(--border)",
            boxShadow: "0 30px 60px rgba(0,0,0,0.4)",
            overflow: "hidden",
            display: "flex",
            flexDirection: "column"
          }}>
            <div style={{ padding: "1.5rem", background: "var(--brand)", color: "white", display: "flex", alignItems: "center", gap: "10px" }}>
              <div style={{ width: "32px", height: "32px", background: "rgba(255,255,255,0.2)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Bot size={18} />
              </div>
              <span style={{ fontWeight: 600 }}>AI Assistant</span>
            </div>
            <div style={{ flex: 1, padding: "1.5rem", display: "flex", flexDirection: "column", gap: "1rem" }}>
              <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 }} style={msgStyle("left")}>Hello! How can I help you today?</motion.div>
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.5 }} style={msgStyle("right")}>I need help with automation.</motion.div>
              <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 2.5 }} style={msgStyle("left", true)}>
                <Sparkles size={14} style={{ marginRight: "6px" }} /> I can certainly help with that!
              </motion.div>
            </div>
          </div>
          {/* Ambient glow */}
          <div style={{ position: "absolute", width: "400px", height: "400px", background: "var(--brand-dim)", filter: "blur(100px)", opacity: 0.2, zIndex: -1 }} />
        </div>
      }
    />
  );
};

const msgStyle = (side, isAi) => ({
  alignSelf: side === "left" ? "flex-start" : "flex-end",
  padding: "0.75rem 1rem",
  background: isAi ? "var(--brand-dim)" : (side === "left" ? "rgba(255,255,255,0.05)" : "var(--brand)"),
  color: side === "left" ? "var(--text-primary)" : "white",
  borderRadius: side === "left" ? "2px 16px 16px 16px" : "16px 2px 16px 16px",
  fontSize: "0.85rem",
  fontWeight: 500,
  maxWidth: "80%",
  display: "flex",
  alignItems: "center"
});

export default Chatbot;
