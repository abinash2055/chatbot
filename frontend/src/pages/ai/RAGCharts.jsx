import React from "react";
import SolutionPageLayout from "../../components/SolutionPageLayout";
import { BarChart, PieChart, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";

const RAGCharts = () => {
  return (
    <SolutionPageLayout
      label="Analytics"
      headline="AI-Powered RAG Analytics & Charts"
      description="Advanced analytics and visualization powered by retrieval-augmented generation for intelligent data insights."
      layoutVariant="centered"
      status={true}
      highlights={[
        {
          title: "Dynamic Charts",
          description: "Interactive visualizations that update in real-time as your data evolves.",
          points: [
            "Line, bar, scatter, and heatmap chart types",
            "Drill-down and zoom controls for exploration",
            "Real-time data binding via WebSocket or polling",
            "Export charts as PNG, SVG, or shareable links"
          ]
        },
        {
          title: "Smart Analytics",
          description: "Context-aware insights generated from your private documents and data.",
          points: [
            "AI-generated summaries and trend narratives",
            "Comparative period-over-period analysis",
            "Anomaly flagging with root-cause suggestions",
            "Natural language queries to generate charts"
          ]
        },
        {
          title: "Insight Extraction",
          description: "AI-driven discovery of hidden patterns in large, complex datasets.",
          points: [
            "Automated correlation and causation detection",
            "Cluster analysis for customer segmentation",
            "Topic modeling across large document sets",
            "Exportable insight reports in PDF and Word"
          ]
        }
      ]}
      visualElement={
        <div className="visual-container" style={{ maxWidth: "1000px", margin: "0 auto", padding: "0 1rem" }}>
          <div style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "center",
            gap: "clamp(0.5rem, 3vw, 1.5rem)",
            height: "240px",
            width: "100%",
            margin: "0 auto"
          }}>
            {[0.4, 0.7, 0.5, 0.9, 0.6, 0.8].map((h, i) => (
              <motion.div
                key={i}
                initial={{ height: 0 }}
                whileInView={{ height: `${h * 100}%` }}
                transition={{ duration: 1, delay: i * 0.1 }}
                style={{
                  flex: "1",
                  maxWidth: "60px",
                  background: i === 3 ? "var(--brand)" : "var(--brand-dim)",
                  borderRadius: "8px 8px 4px 4px",
                  boxShadow: i === 3 ? "0 10px 30px rgba(59, 130, 246, 0.3)" : "none",
                  border: i === 3 ? "1px solid var(--brand)" : "1px solid rgba(255,255,255,0.05)"
                }}
              />
            ))}
          </div>
          <div style={{
            display: "flex",
            justifyContent: "center",
            gap: "clamp(2rem, 8vw, 4rem)",
            marginTop: "3rem",
            flexWrap: "wrap"
          }}>
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: "2rem", fontWeight: 800, color: "var(--brand)" }}>98%</div>
              <div style={{ fontSize: "0.8rem", color: "var(--text-secondary)", textTransform: "uppercase", letterSpacing: "0.1em" }}>Accuracy</div>
            </div>
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: "2rem", fontWeight: 800 }}>2.4s</div>
              <div style={{ fontSize: "0.8rem", color: "var(--text-secondary)", textTransform: "uppercase", letterSpacing: "0.1em" }}>Retrieval</div>
            </div>
          </div>
        </div>
      }
    />
  );
};

export default RAGCharts;
