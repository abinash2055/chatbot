import React from "react";
import SolutionPageLayout from "../../components/SolutionPageLayout";
import { Layout, Code, Zap } from "lucide-react";
import { motion } from "framer-motion";

const WebDev = ({ theme }) => {
  const isDark = theme === "dark";
  const skeletonColor = isDark ? "rgba(255, 255, 255, 0.05)" : "rgba(0, 0, 0, 0.05)";
  const borderColor = isDark ? "rgba(255, 255, 255, 0.1)" : "rgba(0, 0, 0, 0.1)";

  return (
    <SolutionPageLayout
      label="Development"
      headline="Custom Web Applications for Modern Businesses"
      description="Scalable web applications designed for automation, performance, and business growth."
      layoutVariant="centered"
      status={true}
      highlights={[
        {
          title: "Custom Dashboards",
          description: "High-performance administration panels designed for complex data management.",
          points: [
            "Role-based access control and permissions",
            "Real-time KPI tracking and reporting",
            "Drag-and-drop widget customization",
            "Export to PDF, CSV, and Excel formats"
          ]
        },
        {
          title: "API Integration",
          description: "Robust connectivity between your core applications and third-party services.",
          points: [
            "RESTful and GraphQL API design",
            "OAuth 2.0 secure authentication flows",
            "Webhook support for event-driven triggers",
            "Third-party integrations (Stripe, HubSpot, etc.)"
          ]
        },
        {
          title: "Real-Time Systems",
          description: "Instant data synchronization for high-speed, collaborative user environments.",
          points: [
            "WebSocket-based live data streaming",
            "Collaborative editing and multi-user support",
            "Instant push notifications via Firebase",
            "Event-driven microservices architecture"
          ]
        }
      ]}
      visualElement={
        <div className="visual-container card-glass" style={{ display: "flex", height: "400px", width: "100%", maxWidth: "800px", margin: "0 auto", padding: "1.5rem", overflow: "hidden" }}>
          {/* Sidebar */}
          <div style={{ flex: "0 0 150px", borderRight: `1px solid ${borderColor}`, padding: "1rem", height: "100%" }} className="hidden-mobile">
            <div style={{ width: "30px", height: "30px", background: "var(--brand)", borderRadius: "6px", marginBottom: "1.5rem" }} />
            {[1, 2, 3, 4].map(i => (
              <div key={i} style={{ height: "8px", width: i === 1 ? "80%" : "60%", background: skeletonColor, borderRadius: "4px", marginBottom: "1rem" }} />
            ))}
          </div>
          {/* Main Content */}
          <div style={{ flex: 1, padding: "1rem", display: "flex", flexDirection: "column", gap: "1rem" }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1rem" }}>
              {[1, 2, 3].map(i => (
                <div key={i} style={{ height: "60px", background: i === 1 ? "var(--brand-dim)" : skeletonColor, borderRadius: "12px", border: i === 1 ? "1px solid var(--brand)" : "none" }} />
              ))}
            </div>
            <div style={{ flex: 1, background: skeletonColor, borderRadius: "16px", border: `1px solid ${borderColor}`, padding: "1.5rem" }}>
               <div style={{ width: "40%", height: "10px", background: borderColor, borderRadius: "4px", marginBottom: "0.75rem" }} />
               <div style={{ width: "90%", height: "10px", background: borderColor, borderRadius: "5px", marginBottom: "0.75rem" }} />
               <div style={{ width: "70%", height: "10px", background: borderColor, borderRadius: "5px" }} />
            </div>
          </div>
        </div>
      }
    />
  );
};

export default WebDev;
