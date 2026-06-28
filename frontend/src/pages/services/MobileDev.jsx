import React from "react";
import SolutionPageLayout from "../../components/SolutionPageLayout";
import { Smartphone, Tablet, Layers } from "lucide-react";
import { motion } from "framer-motion";

const MobileDev = ({ theme }) => {
  const isDark = theme === "dark";
  const deviceBorder = isDark ? "#1e293b" : "#e2e8f0";
  const skeletonColor = isDark ? "rgba(255, 255, 255, 0.05)" : "rgba(0, 0, 0, 0.05)";

  return (
    <SolutionPageLayout
      label="Mobile First"
      headline="Mobile Apps Built for Real Users"
      description="Modern Android and iOS applications focused on high performance and seamless user experience."
      layoutVariant="centered"
      status={true}
      highlights={[
        {
          title: "Cross-Platform Apps",
          description: "High-performance applications built to run seamlessly on both iOS and Android.",
          points: [
            "React Native and Flutter development",
            "Single codebase, native-level performance",
            "App Store and Google Play deployment",
            "Offline-first architecture support"
          ]
        },
        {
          title: "Secure Authentication",
          description: "Enterprise-grade security protocols to protect user data and private sessions.",
          points: [
            "Biometric login (Face ID / fingerprint)",
            "JWT and OAuth 2.0 token management",
            "End-to-end encrypted data transmission",
            "Multi-factor authentication support"
          ]
        },
        {
          title: "Real-Time Features",
          description: "Instant push notifications and live data updates to maximize user engagement.",
          points: [
            "Firebase Cloud Messaging integration",
            "Live chat and in-app messaging",
            "Real-time location and map tracking",
            "Live feed and activity stream support"
          ]
        }
      ]}
      visualElement={
        <div className="visual-container stack-mobile" style={{ display: "flex", justifyContent: "center", alignItems: "center", perspective: "1000px", height: "100%", gap: "1.5rem" }}>
          <motion.div
            animate={{ rotateY: [-5, 5, -5], y: [0, -15, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            style={{
              width: "160px",
              height: "320px",
              background: "var(--bg-card)",
              borderRadius: "28px",
              border: `3px solid ${deviceBorder}`,
              boxShadow: isDark ? "0 25px 50px rgba(0,0,0,0.5)" : "0 25px 50px rgba(0,0,0,0.1)",
              overflow: "hidden",
              position: "relative"
            }}
          >
            <div style={{ position: "absolute", top: "10px", left: "50%", transform: "translateX(-50%)", width: "50px", height: "15px", background: isDark ? "#0f172a" : "#cbd5e1", borderRadius: "8px" }} />
            <div style={{ padding: "40px 15px" }}>
              <div style={{ width: "100%", height: "100px", background: "var(--brand-dim)", borderRadius: "16px", marginBottom: "1rem" }} />
              <div style={{ width: "80%", height: "10px", background: "var(--border)", borderRadius: "4px", marginBottom: "0.5rem" }} />
              <div style={{ width: "40%", height: "10px", background: "var(--border)", borderRadius: "4px" }} />
            </div>
          </motion.div>
          <motion.div
            animate={{ rotateY: [5, -5, 5], y: [-15, 0, -15] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
            style={{
              width: "140px",
              height: "280px",
              background: "var(--bg-card)",
              borderRadius: "24px",
              border: `3px solid ${deviceBorder}`,
              boxShadow: isDark ? "0 20px 40px rgba(0,0,0,0.4)" : "0 20px 40px rgba(0,0,0,0.08)",
              overflow: "hidden",
              opacity: 0.8
            }}
          >
            <div style={{ padding: "30px 12px" }}>
              <div style={{ width: "100%", height: "25px", background: skeletonColor, borderRadius: "6px", marginBottom: "1rem" }} />
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" }}>
                <div style={{ height: "60px", background: "rgba(59, 130, 246, 0.2)", borderRadius: "10px" }} />
                <div style={{ height: "60px", background: skeletonColor, borderRadius: "10px" }} />
              </div>
            </div>
          </motion.div>
        </div>
      }
    />
  );
};

export default MobileDev;
