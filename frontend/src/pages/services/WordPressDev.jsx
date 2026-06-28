import React from "react";
import SolutionPageLayout from "../../components/SolutionPageLayout";
import { Layout, Globe, Search } from "lucide-react";
import { motion } from "framer-motion";

const WordPressDev = ({ theme }) => {
  const isDark = theme === "dark";

  return (
    <SolutionPageLayout
      label="CMS Solutions"
      headline="Flexible WordPress Solutions"
      description="Custom WordPress websites optimized for speed, scalability, and seamless content management."
      layoutVariant="centered"
      theme={theme}
      status={true}
      highlights={[
        {
          title: "Custom Themes",
          description: "Unique, pixel-perfect designs tailored specifically to your brand identity.",
          points: [
            "Fully bespoke Gutenberg block development",
            "Mobile-first, responsive layouts",
            "Brand-consistent color systems and typography",
            "Performance-optimized CSS and asset delivery"
          ]
        },
        {
          title: "WooCommerce",
          description: "Full-featured e-commerce solutions built for performance and online growth.",
          points: [
            "Custom product and checkout flows",
            "Payment gateway integrations (Stripe, PayPal)",
            "Inventory and order management automation",
            "Abandoned cart recovery and upsell modules"
          ]
        },
        {
          title: "SEO Optimization",
          description: "Advanced technical optimization to ensure high visibility in search rankings.",
          points: [
            "Schema markup and structured data setup",
            "Core Web Vitals and page speed tuning",
            "XML sitemap and robots.txt configuration",
            "Yoast / Rank Math integration and strategy"
          ]
        }
      ]}
      visualElement={
        <div className="visual-container" style={{ position: "relative", height: "250px", width: "100%", maxWidth: "600px", margin: "0 auto" }}>
          <div style={{
            position: "absolute",
            top: 0,
            right: "10%",
            width: "80%",
            height: "180px",
            background: isDark ? "rgba(255,255,255,0.02)" : "#f1f5f9",
            borderRadius: "12px",
            border: isDark ? "1px solid rgba(255,255,255,0.1)" : "1px solid #e2e8f0",
            overflow: "hidden",
            boxShadow: isDark ? "0 15px 30px rgba(0,0,0,0.3)" : "0 15px 30px rgba(0,0,0,0.05)"
          }}>
            <div style={{
              height: "30px",
              background: isDark ? "rgba(255,255,255,0.05)" : "#fff",
              borderBottom: isDark ? "1px solid rgba(255,255,255,0.1)" : "1px solid #e2e8f0",
              display: "flex",
              alignItems: "center",
              padding: "0 0.75rem",
              gap: "4px"
            }}>
              <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#cbd5e1" }} />
              <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#cbd5e1" }} />
              <div style={{ width: "60px", height: "10px", background: isDark ? "rgba(255,255,255,0.05)" : "#f8fafc", borderRadius: "3px", marginLeft: "0.5rem" }} />
            </div>
            <div style={{ padding: "0.75rem" }}>
              <div style={{ height: "40px", background: isDark ? "rgba(255,255,255,0.03)" : "#fff", borderRadius: "8px", marginBottom: "0.75rem" }} />
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "0.5rem" }}>
                {[1, 2, 3].map(i => <div key={i} style={{ height: "30px", background: isDark ? "rgba(255,255,255,0.02)" : "#fff", borderRadius: "6px" }} />)}
              </div>
            </div>
          </div>
          <div style={{
            position: "absolute",
            bottom: "10%",
            left: "5%",
            width: "50%",
            height: "120px",
            background: isDark ? "var(--bg-card)" : "#ffffff",
            borderRadius: "12px",
            border: isDark ? "1px solid var(--brand)" : "1px solid #e2e8f0",
            padding: "0.75rem",
            boxShadow: isDark ? "0 20px 40px rgba(0,0,0,0.5)" : "0 20px 40px rgba(0,0,0,0.1)",
            zIndex: 2
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "0.5rem" }}>
              <div style={{ width: "16px", height: "16px", background: "#21759b", borderRadius: "3px" }} />
              <div style={{ fontWeight: 600, fontSize: "0.7rem", color: isDark ? "white" : "inherit" }}>WP Dashboard</div>
            </div>
            {[1, 2].map(i => <div key={i} style={{ height: "6px", background: isDark ? "rgba(255,255,255,0.05)" : "#f1f5f9", borderRadius: "3px", marginBottom: "0.5rem", width: i === 2 ? "50%" : "100%" }} />)}
          </div>
        </div>
      }
    />
  );
};

export default WordPressDev;
