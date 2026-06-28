import React from "react";
import SolutionPageLayout from "../components/SolutionPageLayout";
import { Settings, Puzzle, Globe } from "lucide-react";

const OtherSolutions = () => {
  return (
    <SolutionPageLayout
      label="Custom Digital"
      headline="Custom Digital Solutions Tailored to Your Business"
      description="Flexible technology solutions designed around unique business needs, from API integrations to custom software."
      layoutVariant="split"
      status={true}
      highlights={[
        {
          title: "Custom Software",
          description: "Tailor-made applications designed specifically around your unique business needs.",
          points: [
            "Requirements discovery and technical scoping",
            "Agile delivery with regular milestone reviews",
            "Scalable cloud-native architecture by default",
            "Full source code ownership and documentation"
          ]
        },
        {
          title: "API Integration",
          description: "Seamlessly connecting disparate systems for a unified, efficient business experience.",
          points: [
            "Legacy system modernization via API wrappers",
            "ETL pipelines for cross-platform data sync",
            "iPaaS connectors for no-code integrations",
            "Real-time event streaming between platforms"
          ]
        },
        {
          title: "Digital Transformation",
          description: "Modernizing your legacy processes with state-of-the-art digital technology.",
          points: [
            "End-to-end business process digitization",
            "Cloud migration strategy and execution",
            "Employee training and change management support",
            "ROI measurement and optimization roadmaps"
          ]
        }
      ]}
      visualElement={
        <div className="visual-container" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem" }}>
          <div style={{ background: "rgba(255,255,255,0.03)", borderRadius: "24px", border: "1px solid rgba(255,255,255,0.05)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Settings size={40} style={{ opacity: 0.2 }} />
          </div>
          <div style={{ background: "var(--brand-dim)", borderRadius: "24px", border: "1px solid var(--brand)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Puzzle size={40} color="var(--brand)" />
          </div>
          <div style={{ gridColumn: "span 2", background: "rgba(255,255,255,0.02)", borderRadius: "24px", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Globe size={40} style={{ opacity: 0.1 }} />
          </div>
        </div>
      }
    />
  );
};

export default OtherSolutions;
