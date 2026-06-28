import React from "react";
import { motion } from "framer-motion";
import { CheckCircle, ArrowRight } from "lucide-react";

const SolutionDetail = ({ data }) => {
  const { hero, introduction, keyFeatures, visualizationIdea } = data;

  return (
    <div style={{ background: "var(--bg)", color: "var(--text-primary)", minHeight: "100vh" }}>
      {/* Hero Section */}
      <section style={{ 
        padding: "160px 20px 80px", 
        textAlign: "center", 
        background: "linear-gradient(to bottom, var(--brand-dim) 0%, transparent 100%)",
        position: "relative",
        overflow: "hidden"
      }}>
        {/* Decorative background blur */}
        <div style={{ 
          position: "absolute", 
          top: "-10%", 
          left: "50%", 
          transform: "translateX(-50%)",
          width: "600px", 
          height: "600px", 
          background: "var(--brand-dim)", 
          filter: "blur(120px)", 
          borderRadius: "50%", 
          opacity: 0.3, 
          zIndex: 0 
        }} />

        <div style={{ maxWidth: "900px", margin: "0 auto", position: "relative", zIndex: 1 }}>
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="label-chip" 
            style={{ marginBottom: "1.5rem" }}
          >
            Solution Overview
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            style={{ 
              fontSize: "clamp(2.5rem, 5vw, 4rem)", 
              fontWeight: 800, 
              lineHeight: 1.1, 
              marginBottom: "1.5rem",
              fontFamily: "var(--font-heading)",
              letterSpacing: "-0.02em"
            }}
          >
            {hero.headline}
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            style={{ 
              fontSize: "clamp(1.1rem, 2vw, 1.35rem)", 
              color: "var(--text-secondary)", 
              maxWidth: "700px", 
              margin: "0 auto",
              lineHeight: 1.6
            }}
          >
            {hero.subheadline}
          </motion.p>
        </div>
      </section>

      {/* Content Section */}
      <section style={{ padding: "80px 20px" }}>
        <div style={{ 
          maxWidth: "1200px", 
          margin: "0 auto", 
          display: "grid", 
          gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))", 
          gap: "5rem",
          alignItems: "start"
        }}>
          {/* Left: Introduction & Features */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 style={{ fontSize: "2rem", fontWeight: 700, marginBottom: "1.5rem", fontFamily: "var(--font-heading)" }}>Introduction</h2>
            <div style={{ 
              fontSize: "1.1rem", 
              color: "var(--text-secondary)", 
              lineHeight: 1.8, 
              marginBottom: "3rem",
              whiteSpace: "pre-line"
            }}>
              {introduction}
            </div>

            <h2 style={{ fontSize: "1.8rem", fontWeight: 700, marginBottom: "1.5rem", fontFamily: "var(--font-heading)" }}>Key Features</h2>
            <div style={{ display: "grid", gap: "1rem" }}>
              {keyFeatures.map((feature, i) => (
                <div key={i} style={{ 
                  display: "flex", 
                  alignItems: "center", 
                  gap: "1rem", 
                  padding: "1rem", 
                  background: "var(--bg-card-alt)", 
                  borderRadius: "12px",
                  border: "1px solid var(--border-subtle)"
                }}>
                  <CheckCircle size={22} color="var(--brand)" style={{ flexShrink: 0 }} />
                  <span style={{ fontWeight: 500, color: "var(--text-primary)" }}>{feature}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: Visualization Placeholder */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            style={{ position: "sticky", top: "120px" }}
          >
            <div className="card-glass" style={{ 
              padding: "3rem", 
              borderRadius: "24px", 
              textAlign: "center",
              minHeight: "400px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              background: "var(--glass-bg)",
              border: "1px solid var(--brand-mid)",
              boxShadow: "0 20px 50px rgba(0,0,0,0.1)"
            }}>
              <div style={{ 
                width: "80px", 
                height: "80px", 
                background: "var(--brand-dim)", 
                borderRadius: "20px", 
                display: "flex", 
                alignItems: "center", 
                justifyContent: "center",
                marginBottom: "2rem",
                color: "var(--brand)"
              }}>
                <ArrowRight size={40} />
              </div>
              <h3 style={{ fontSize: "1.5rem", fontWeight: 700, marginBottom: "1rem" }}>Visualization Idea</h3>
              <p style={{ color: "var(--text-secondary)", fontSize: "1rem", lineHeight: 1.5 }}>
                {visualizationIdea}
              </p>
              
              {/* Decorative elements for the visualization box */}
              <div style={{ 
                marginTop: "2rem",
                width: "100%",
                height: "150px",
                background: "linear-gradient(45deg, var(--brand-dim), transparent)",
                borderRadius: "12px",
                border: "1px dashed var(--brand-mid)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "0.8rem",
                color: "var(--brand)",
                opacity: 0.6
              }}>
                [ Graphical Visualization Component ]
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section style={{ padding: "100px 20px", textAlign: "center" }}>
        <div style={{ 
          maxWidth: "800px", 
          margin: "0 auto", 
          padding: "4rem", 
          background: "var(--brand)", 
          borderRadius: "32px",
          color: "white"
        }}>
          <h2 style={{ fontSize: "2.5rem", fontWeight: 800, marginBottom: "1rem" }}>Ready to Start?</h2>
          <p style={{ fontSize: "1.2rem", opacity: 0.9, marginBottom: "2rem" }}>
            Get in touch with our team to discuss how {hero.headline} can benefit your business.
          </p>
          <button 
            className="btn-primary" 
            style={{ background: "white", color: "var(--brand)", padding: "1rem 2.5rem", fontSize: "1.1rem" }}
          >
            Get a Free Quote
          </button>
        </div>
      </section>
    </div>
  );
};

export default SolutionDetail;
