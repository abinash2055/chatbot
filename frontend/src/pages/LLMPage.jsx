import React from "react";
import SolutionPageLayout from "../components/SolutionPageLayout";
import { Cpu, Terminal, Layers } from "lucide-react";

const LLMPage = ({ theme }) => {
  const isDark = theme === "dark";
  const skeletonColor = isDark ? "rgba(255, 255, 255, 0.05)" : "rgba(0, 0, 0, 0.05)";
  const terminalBg = isDark ? "rgba(255, 255, 255, 0.01)" : "rgba(0, 0, 0, 0.02)";
  const borderColor = isDark ? "rgba(255, 255, 255, 0.05)" : "rgba(0, 0, 0, 0.08)";

  return (
    <SolutionPageLayout
      label="Language Intelligence"
      headline="Custom LLM Systems for Enterprise"
      description="Large Language Model integrations designed for scalable AI systems and production-ready enterprise applications."
      layoutVariant="dashboard"
      status={true}
      highlights={[
        {
          title: "LLM Integration",
          description: "Seamlessly embed state-of-the-art models like GPT-4 or Claude into your platform.",
          points: [
            "OpenAI, Anthropic, and open-source model support",
            "Streaming completions for fast user experience",
            "Token usage monitoring and cost controls",
            "Prompt versioning and A/B testing pipelines"
          ]
        },
        {
          title: "NLP Systems",
          description: "Advanced natural language processing for deep understanding of human intent.",
          points: [
            "Named entity recognition and text classification",
            "Sentiment analysis and opinion mining",
            "Multilingual support across 50+ languages",
            "Custom entity extraction for domain-specific data"
          ]
        },
        {
          title: "Model Fine-Tuning",
          description: "Customizing AI models on your specific business data for maximum precision.",
          points: [
            "Supervised fine-tuning on proprietary datasets",
            "RLHF alignment for brand-safe outputs",
            "LoRA / QLoRA for efficient resource training",
            "Evaluation and benchmarking against baselines"
          ]
        }
      ]}
      visualElement={
        <div className="visual-container" style={{ display: "flex", flexDirection: "column", gap: "1.5rem", padding: "1.5rem" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "1.5rem" }}>
            <div style={{ height: "64px", background: terminalBg, borderRadius: "14px", border: `1px solid ${borderColor}`, display: "flex", alignItems: "center", padding: "0 1.5rem" }}>
              <Terminal size={20} style={{ marginRight: "1rem", opacity: 0.5 }} />
              <div style={{ height: "10px", width: "100%", maxWidth: "120px", background: "var(--brand)", opacity: 0.4, borderRadius: "5px" }} />
            </div>
            <div style={{ height: "64px", background: "var(--brand-dim)", borderRadius: "14px", border: "1px solid var(--brand)", display: "flex", alignItems: "center", padding: "0 1.5rem" }}>
              <Cpu size={20} style={{ marginRight: "1rem", color: "var(--brand)" }} />
              <div style={{ height: "10px", width: "100%", maxWidth: "100px", background: "var(--brand)", borderRadius: "5px" }} />
            </div>
          </div>
          <div style={{ flex: 1, background: terminalBg, borderRadius: "20px", border: `1px solid ${borderColor}`, padding: "2rem", fontFamily: "var(--font-mono)", fontSize: "0.85rem", color: "var(--text-secondary)", minHeight: "250px" }}>
            <div style={{ color: "var(--brand)", marginBottom: "0.5rem" }}>{`// Initializing LLM context...`}</div>
            <div style={{ marginBottom: "0.5rem" }}>{`> Fetching enterprise data sources`}</div>
            <div style={{ marginBottom: "0.5rem" }}>{`> Applying custom weights and fine-tuning`}</div>
            <div style={{ color: "#22c55e" }}>{`> System Ready: Advanced reasoning active.`}</div>
            <div style={{ marginTop: "1rem", height: "10px", width: "80%", background: skeletonColor, borderRadius: "5px" }} />
            <div style={{ marginTop: "0.5rem", height: "10px", width: "60%", background: skeletonColor, borderRadius: "5px" }} />
          </div>
        </div>
      }
    />
  );
};

export default LLMPage;
