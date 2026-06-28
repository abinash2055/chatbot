import React from "react";
import SolutionPageLayout from "../components/SolutionPageLayout";
import { Search, Database, Network } from "lucide-react";
import { motion } from "framer-motion";

const RAGPage = ({ theme }) => {
  const isDark = theme === "dark";

  return (
    <SolutionPageLayout
      label="Cognitive Search"
      headline="Neural Retrieval Architecture"
      description="Connect your enterprise knowledge to LLMs with industrial-grade RAG pipelines, ensuring absolute data privacy and source-backed precision."
      layoutVariant="centered"
      theme={theme}
      status={true}
      highlights={[
        {
          title: "Vector Embedding Matrix",
          description: "Transforming unstructured documents into high-dimensional numerical coordinates for deep semantic understanding.",
          points: [
            "Support for multi-modal embeddings (Text, Image, PDF)",
            "Optimized chunking strategies with sliding windows",
            "High-performance vector database orchestration",
            "Hardware-accelerated similarity search"
          ]
        },
        {
          title: "Intelligent Retrieval",
          description: "Advanced algorithms to extract the most relevant context while maintaining perfect data isolation.",
          points: [
            "Hybrid Search (Keyword + Semantic) integration",
            "Contextual re-ranking for improved answer quality",
            "Metadata-based filtering and permission control",
            "Automated query expansion for broader coverage"
          ]
        },
        {
          title: "Knowledge Governance",
          description: "End-to-end auditability and transparency for AI-generated answers.",
          points: [
            "Granular source citations with direct document links",
            "Data encryption at rest and during retrieval",
            "Real-time knowledge base synchronization",
            "Enterprise-scale multi-tenancy support"
          ]
        }
      ]}
      visualElement={
        <div className="visual-container card-glass" style={{ 
          height: "420px", 
          display: "flex", 
          flexDirection: "column", 
          overflow: "hidden", 
          padding: 0,
          background: isDark ? "rgba(11, 19, 43, 0.4)" : "rgba(255, 255, 255, 0.6)",
          border: "1px solid var(--border-subtle)"
        }}>
          {/* Header */}
          <div style={{ 
            padding: "0.75rem 1.25rem", 
            borderBottom: "1px solid var(--border-subtle)", 
            display: "flex", 
            alignItems: "center",
            gap: "1rem",
            background: isDark ? "rgba(0,0,0,0.3)" : "rgba(0,0,0,0.02)"
          }}>
            <div style={{ display: "flex", gap: "6px" }}>
              <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#ff5f56" }} />
              <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#ffbd2e" }} />
              <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#27c93f" }} />
            </div>
          </div>

          <div style={{ flex: 1, position: "relative", padding: "1.5rem", overflow: "hidden" }}>
             {/* Neural Grid Overlay */}
             <div style={{ 
               position: "absolute", inset: 0, 
               backgroundImage: isDark
                 ? `linear-gradient(rgba(0, 210, 255, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 210, 255, 0.05) 1px, transparent 1px)`
                 : `linear-gradient(rgba(37, 99, 235, 0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(37, 99, 235, 0.06) 1px, transparent 1px)`,
               backgroundSize: "30px 30px", opacity: 0.3 
             }} />

             {/* Animated Data Shards */}
             {[0, 1, 2, 3].map((i) => (
               <motion.div
                 key={i}
                 initial={{ opacity: 0, x: -50 }}
                 animate={{ opacity: [0, 1, 0], x: 400 }}
                 transition={{ duration: 4, delay: i * 1, repeat: Infinity, ease: "linear" }}
                 style={{
                   position: "absolute",
                   top: `${20 + (i * 20)}%`,
                   left: "-10%",
                   width: "12px", height: "12px", background: "var(--brand)",
                   clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)",
                   filter: "drop-shadow(0 0 5px var(--brand))"
                 }}
               />
             ))}

             {/* Central Processing Core */}
             <div style={{ 
               position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)",
               width: "140px", height: "140px", border: "1px solid var(--accent)", borderRadius: "50%",
               display: "flex", alignItems: "center", justifyContent: "center"
             }}>
               <motion.div
                 animate={{ rotate: 360 }}
                 transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                 style={{ position: "absolute", inset: "-5px", border: "1px dashed var(--accent)", borderRadius: "50%", opacity: 0.3 }}
               />
               <div style={{ textAlign: "center" }}>
                 <Search size={32} color="var(--accent)" />
               </div>
             </div>

             {/* Shard Destination (Knowledge Base) */}
             <div style={{ 
               position: "absolute", right: "1.5rem", top: "50%", transform: "translateY(-50%)",
               display: "flex", flexDirection: "column", gap: "0.5rem"
             }}>
                {[1, 2, 3, 4, 5].map(i => (
                  <motion.div 
                    key={i}
                    animate={{ opacity: [0.2, 0.8, 0.2] }}
                    transition={{ duration: 2, delay: i * 0.3, repeat: Infinity }}
                    style={{ width: "30px", height: "4px", background: "var(--brand)", borderRadius: "2px" }} 
                  />
                ))}
             </div>
          </div>
        </div>
      }
    />
  );
};

const floatingCardStyle = (top, left) => ({
  position: "absolute",
  top,
  left,
  padding: "1rem 1.5rem",
  background: "rgba(255, 255, 255, 0.03)",
  backdropFilter: "blur(12px)",
  borderRadius: "16px",
  border: "1px solid rgba(255, 255, 255, 0.1)",
  display: "flex",
  alignItems: "center",
  gap: "1rem",
  boxShadow: "0 15px 30px rgba(0,0,0,0.2)",
  zIndex: 2,
  whiteSpace: "nowrap"
});

export default RAGPage;
