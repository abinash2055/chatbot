import React from "react";
import SolutionPageLayout from "../../components/SolutionPageLayout";
import { Database, RefreshCw, Layers } from "lucide-react";
import { motion } from "framer-motion";

const DynamicSite = ({ theme }) => {
  const isDark = theme === "dark";

  return (
    <SolutionPageLayout
      label="State Management"
      headline="Reactive Dynamic Architectures"
      description="Engineered for real-time interaction, our dynamic systems synchronize state across global users with sub-millisecond precision."
      layoutVariant="centered"
      theme={theme}
      status={true}
      highlights={[
        {
          title: "Real-time State Sync",
          description: "Database-driven reactivity that propagates changes instantly without page refreshes.",
          points: [
            "WebSocket & gRPC streaming for low-latency updates",
            "Optimistic UI updates for seamless user perception",
            "Conflict-free Replicated Data Types (CRDTs)",
            "Server-Sent Events (SSE) for efficient data pushing"
          ]
        },
        {
          title: "Enterprise Middleware",
          description: "Robust API orchestration layers connecting front-facing apps to secure core services.",
          points: [
            "GraphQL & RESTful API design with strict typing",
            "JWT/OAuth2 based secure authentication flows",
            "Rate-limiting and request throttling at the edge",
            "Automated API documentation (Swagger/OpenAPI)"
          ]
        },
        {
          title: "Hybrid Rendering",
          description: "Optimized performance balancing Server-Side Rendering (SSR) and Client-Side Hydration.",
          points: [
            "Next.js Incremental Static Regeneration (ISR)",
            "Dynamic component pre-fetching based on intent",
            "Edge caching of personalized dynamic content",
            "Core Web Vitals optimized for search visibility"
          ]
        }
      ]}
      visualElement={
        <div className="visual-container card-glass" style={{ 
          height: "450px", 
          display: "flex", 
          flexDirection: "column", 
          overflow: "hidden", 
          padding: 0,
          background: isDark ? "rgba(11, 19, 43, 0.4)" : "rgba(255, 255, 255, 0.6)",
          border: "1px solid var(--border-subtle)"
        }}>
          {/* System Status Header */}
          <div style={{ 
            padding: "0.75rem 1.25rem", 
            borderBottom: "1px solid var(--border-subtle)", 
            display: "flex", 
            justifyContent: "space-between",
            alignItems: "center",
            background: isDark ? "rgba(0,0,0,0.2)" : "rgba(0,0,0,0.02)"
          }}>
            <div style={{ display: "flex", gap: "6px" }}>
              <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#ff5f56" }} />
              <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#ffbd2e" }} />
              <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#27c93f" }} />
            </div>
            <div style={{ fontSize: "0.6rem", fontWeight: 800, color: "var(--brand)", letterSpacing: "0.1em" }}>ACTIVE_SYNC_SESSION</div>
          </div>

          <div style={{ flex: 1, position: "relative", padding: "2rem" }}>
            <svg viewBox="0 0 800 300" style={{ width: "100%", height: "100%", overflow: "visible" }}>
              {/* Connection Paths */}
              <motion.path 
                d="M 120 150 C 300 50, 500 50, 680 100" 
                fill="none" stroke="var(--brand)" strokeWidth="2" strokeDasharray="8,8"
                animate={{ strokeDashoffset: [-32, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              />
              <motion.path 
                d="M 120 150 C 300 250, 500 250, 680 200" 
                fill="none" stroke="var(--accent)" strokeWidth="2" strokeDasharray="8,8"
                animate={{ strokeDashoffset: [32, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              />

              {/* Source Node (Database) */}
              <foreignObject x="40" y="85" width="120" height="130">
                <div 
                  style={{ 
                    width: "100px", height: "130px", border: "1px solid var(--brand)", borderRadius: "16px",
                    display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", 
                    background: "var(--bg-card)", boxShadow: isDark ? "0 10px 30px rgba(0, 212, 255, 0.15)" : "0 4px 16px rgba(0,0,0,0.06)"
                  }}
                >
                  <Database size={32} color="var(--brand)" />
                  <div style={{ marginTop: "12px", width: "40%", height: "2px", background: "var(--brand)", opacity: 0.3 }} />
                  <div style={{ marginTop: "4px", width: "20%", height: "2px", background: "var(--brand)", opacity: 0.3 }} />
                </div>
              </foreignObject>

              {/* Consumer Nodes (UI) */}
              <foreignObject x="640" y="50" width="160" height="200">
                <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
                  {[1, 2].map(i => (
                    <div 
                      key={i}
                      style={{ 
                        width: "140px", height: "70px", background: "var(--bg-card)",
                        border: "1px solid var(--border-subtle)", borderRadius: "12px",
                        padding: "1rem", display: "flex", flexDirection: "column", gap: "6px",
                        boxShadow: isDark ? "0 2px 8px rgba(0,0,0,0.3)" : "0 2px 8px rgba(0,0,0,0.06)"
                      }}
                    >
                      <div style={{ width: "30%", height: "4px", background: i === 1 ? "var(--brand)" : "var(--accent)", borderRadius: "2px" }} />
                      <div style={{ width: "90%", height: "3px", background: "var(--border-subtle)", borderRadius: "2px" }} />
                    </div>
                  ))}
                </div>
              </foreignObject>
            </svg>

            {/* Sync Badge */}
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              style={{
                position: "absolute", bottom: "1.5rem", left: "50%", transform: "translateX(-50%)",
                padding: "0.5rem 1.25rem", background: "rgba(34, 197, 94, 0.05)", border: "1px solid rgba(34, 197, 94, 0.3)",
                borderRadius: "99px", display: "flex", alignItems: "center", gap: "8px"
              }}
            >
              <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#22c55e", boxShadow: "0 0 10px #22c55e" }} />
              <span style={{ color: "#22c55e", fontSize: "0.6rem", fontWeight: 800, letterSpacing: "0.15em" }}>SYSTEM_STATE: SYNCHRONIZED</span>
            </motion.div>
          </div>
        </div>
      }
    />
  );
};

export default DynamicSite;
