import React from "react";
import { motion } from "framer-motion";
import { CheckCircle, ArrowRight, MousePointer2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import StatusTag from "./StatusTag";
import UpcomingStatus from "./UpcomingStatus";
import PremiumCard, { CardTitle, CardDescription } from "./PremiumCard";

const SolutionPageLayout = ({
  label = "Solution",
  headline,
  description,
  highlights = [],
  layoutVariant = "split", // split, centered, dashboard, glass, floating
  theme = "dark",
  visualElement = null,
  status = null,
  showHeroCTA = true,
  heroMinHeight = "calc(100vh - 70px)",
  bgImage = null,
  children
}) => {
  const navigate = useNavigate();

  const handleScrollDown = () => {
    window.scrollTo({
      top: window.innerHeight,
      behavior: "smooth"
    });
  };

  // Layout-specific styles
  const isDark = theme === "dark";
  const bg = isDark ? "var(--bg)" : "var(--bg-subtle)";
  const textPrimary = isDark ? "var(--text-primary)" : "#0f172a";
  const textSecondary = isDark ? "var(--text-secondary)" : "#475569";

  const dynamicHeadlineStyle = {
    ...heroHeadlineStyle,
    color: bgImage
      ? (isDark ? "#fff" : "var(--text-primary)")
      : textPrimary,
    textShadow: bgImage && isDark ? "0 2px 4px rgba(0,0,0,0.3)" : "none"
  };

  const dynamicSubStyle = {
    ...heroSubStyle,
    color: bgImage
      ? (isDark ? "rgba(255,255,255,0.9)" : "var(--text-secondary)")
      : textSecondary,
    textShadow: bgImage && isDark ? "0 2px 4px rgba(0,0,0,0.2)" : "none"
  };

  return (
    <div style={{ background: bg, color: textPrimary, minHeight: "100vh", overflow: "hidden", position: "relative" }}>

      {/* Reusable Status Tag */}

      <section
        className="solution-hero-section"
        style={{
          minHeight: heroMinHeight,
          display: "flex",
          alignItems: "center",
          padding: "100px 20px 80px",
          position: "relative",
          overflow: "hidden"
        }}
      >
        <div style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: "150px",
          background: `linear-gradient(to bottom, transparent, ${isDark ? "var(--bg)" : "#ffffff"})`,
          zIndex: 1,
          pointerEvents: "none"
        }} />

        {bgImage && (
          <>
            <div style={{
              position: "absolute",
              inset: 0,
              backgroundImage: `url(${bgImage})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              backgroundAttachment: "fixed", // Pinned image effect
              zIndex: 0,
              opacity: isDark ? 1 : 0.4, // even more image visibility
            }} />
            <div style={{
              position: "absolute",
              inset: 0,
              background: isDark
                ? "linear-gradient(to right, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.4) 100%)"
                : "rgba(255, 255, 255, 0.2)", // Very subtle whitish wash
              zIndex: 1
            }} />
            <div style={{
              position: "absolute",
              top: 0, left: 0, right: 0, height: "150px",
              background: isDark
                ? "linear-gradient(to bottom, var(--bg), transparent)"
                : "linear-gradient(to bottom, var(--bg-subtle), transparent)",
              zIndex: 2
            }} />
            <div style={{
              position: "absolute",
              bottom: 0, left: 0, right: 0, height: "220px",
              background: isDark
                ? "linear-gradient(to top, var(--bg), transparent)"
                : "linear-gradient(to top, var(--bg-subtle), transparent)",
              zIndex: 2
            }} />
          </>
        )}

        <div style={{ maxWidth: "1400px", margin: "0 auto", width: "100%", position: "relative", zIndex: 30 }}>
          {status && (
            status === true || status === "Upcoming Service" ? (
              <UpcomingStatus style={{ margin: "0 auto 2rem" }} />
            ) : (
              <StatusTag status={status} style={{ margin: "0 auto 2rem" }} />
            )
          )}

          {layoutVariant === "split" && (
            <div style={{ display: "grid", gridTemplateColumns: "1.05fr 0.95fr", gap: "4rem", alignItems: "center" }} className="responsive-grid">
              <motion.div
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, ease: "easeOut" }}
              >
                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  style={dynamicHeadlineStyle}
                  className="section-title"
                >
                  {(() => {
                    const words = headline.split(" ");
                    if (words.length <= 1) return headline;
                    const lastWord = words.pop();
                    return (
                      <>
                        {words.join(" ")} <span>{lastWord}</span>
                      </>
                    );
                  })()}
                </motion.h1>
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  style={dynamicSubStyle}
                >
                  {description}
                </motion.p>
                {showHeroCTA && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    style={btnGroupStyle}
                  >
                    <button className="btn-primary" onClick={() => navigate("/contact")}>Get Consultation</button>
                  </motion.div>
                )}
              </motion.div>
              {visualElement !== false && (
                <motion.div
                  initial={{ opacity: 0, x: 40, scale: 0.95 }}
                  whileInView={{ opacity: 1, x: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                  style={visualWrapperStyle}
                  className="visual-wrapper"
                >
                  {visualElement || <DefaultVisual />}
                </motion.div>
              )}
            </div>
          )}

          {layoutVariant === "centered" && (
            <div style={{ textAlign: "center", maxWidth: "900px", margin: "0 auto" }}>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <motion.h1
                  style={dynamicHeadlineStyle}
                  className="section-title"
                >
                  {(() => {
                    const words = headline.split(" ");
                    if (words.length <= 1) return headline;
                    const lastWord = words.pop();
                    return (
                      <>
                        {words.join(" ")} <span>{lastWord}</span>
                      </>
                    );
                  })()}
                </motion.h1>
                <p style={{ ...dynamicSubStyle, margin: showHeroCTA ? "0 auto 2.5rem" : "0 auto 1rem" }}>{description}</p>
                {showHeroCTA && (
                  <div style={{ ...btnGroupStyle, justifyContent: "center", marginBottom: "3rem" }}>
                    <button className="btn-primary" onClick={() => navigate("/contact")}>Get Consultation</button>
                  </div>
                )}
              </motion.div>
              {visualElement !== false && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  style={{ width: "100%", maxWidth: "800px", margin: "0 auto" }}
                >
                  {visualElement || <DefaultVisual />}
                </motion.div>
              )}
            </div>
          )}

          {layoutVariant === "dashboard" && (
            <div style={{ display: "flex", flexDirection: "column", gap: "4rem" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: "2rem" }}>
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ maxWidth: "700px" }}>
                  <h1 style={{ ...dynamicHeadlineStyle, fontSize: "clamp(2.5rem, 6vw, 4.5rem)" }}>{headline}</h1>
                  <p style={dynamicSubStyle}>{description}</p>
                  {showHeroCTA && (
                    <div style={btnGroupStyle}>
                      <button className="btn-primary" onClick={() => navigate("/contact")}>Get Consultation</button>
                      <button style={btnSecondaryStyle} onClick={() => navigate("/contact")}>Start Project <ArrowRight size={16} /></button>
                    </div>
                  )}
                </motion.div>
              </div>
              {visualElement !== false && (
                <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} className="card-glass dashboard-mock" style={dashboardMockStyle}>
                  {visualElement || <DefaultVisual type="dashboard" />}
                </motion.div>
              )}
            </div>
          )}

          {layoutVariant === "glass" && (
            <div style={{ position: "relative", padding: "1rem 0" }}>
              <div style={glassBgDecoration} />
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="card-glass glass-panel"
                style={glassPanelStyle}
              >
                <div style={{ maxWidth: "700px" }}>
                  <h1 style={dynamicHeadlineStyle}>{headline}</h1>
                  <p style={dynamicSubStyle}>{description}</p>
                  {showHeroCTA && (
                    <div style={btnGroupStyle}>
                      <button className="btn-primary" onClick={() => navigate("/contact")}>Get Started</button>
                      <button style={btnSecondaryStyle} onClick={() => navigate("/contact")}>Start Project</button>
                    </div>
                  )}
                </div>
                <div style={{ flex: 1, display: "flex", justifyContent: "center" }}>
                  {visualElement || <DefaultVisual type="glass" />}
                </div>
              </motion.div>
            </div>
          )}

          {layoutVariant === "floating" && (
            <div style={{ display: "grid", gridTemplateColumns: "1.05fr 0.95fr", gap: "4rem", alignItems: "center" }} className="responsive-grid floating-grid">
              <motion.div
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, ease: "easeOut" }}
              >
                <h1 style={dynamicHeadlineStyle}>{headline}</h1>
                <p style={dynamicSubStyle}>{description}</p>
                {showHeroCTA && (
                  <div style={btnGroupStyle}>
                    <button className="btn-primary" onClick={() => navigate("/contact")}>Get Consultation</button>
                  </div>
                )}
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 40, y: 20 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                style={{ position: "relative", height: "400px" }}
              >
                {visualElement || <FloatingCardsVisual />}
              </motion.div>
            </div>
          )}

        </div>

        {/* Discovery Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          whileHover={{ y: 5 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          onClick={handleScrollDown}
          style={{
            position: "absolute",
            bottom: "40px",
            left: "50%",
            transform: "translateX(-50%)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "10px",
            zIndex: 35,
            pointerEvents: "auto",
            cursor: "pointer"
          }}
        >
          <span style={{
            fontSize: "0.65rem",
            fontWeight: 800,
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: isDark ? "rgba(255,255,255,0.4)" : "var(--text-tertiary)"
          }}>
            scroll down
          </span>
          <div style={{
            width: "24px",
            height: "40px",
            borderRadius: "100px",
            border: `2px solid ${isDark ? "rgba(255,255,255,0.2)" : "var(--border)"}`,
            position: "relative",
            display: "flex",
            justifyContent: "center",
            padding: "6px"
          }}>
            <motion.div
              animate={{
                y: [0, 15, 0],
                opacity: [1, 0.4, 1]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              style={{
                width: "4px",
                height: "8px",
                borderRadius: "100px",
                background: "var(--brand)"
              }}
            />
          </div>
        </motion.div>
      </section>

      {/* 2. MINIMAL HIGHLIGHTS */}
      {highlights && highlights.length > 0 && (
        <section style={{ padding: "20px 20px 80px" }}>
          <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
            {/* Section Header */}
            <div style={{ textAlign: "center", marginBottom: "3rem" }}>
              <p style={{ fontSize: "0.8rem", fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--brand)", marginBottom: "0.75rem" }}>
                What We Offer
              </p>
              <h2 style={{ fontSize: "clamp(1.8rem, 3vw, 2.5rem)", fontWeight: 800, margin: 0 }}>
                Key Features
              </h2>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "1.5rem" }}>
              {highlights.map((h, i) => (
                <PremiumCard
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  padding="1.75rem 2rem"
                  className="card-mixed"
                  style={{
                    display: "flex",
                    alignItems: "start",
                    gap: "1.25rem"
                  }}
                >
                  <div style={{ ...iconBoxStyle, marginTop: "2px", flexShrink: 0, borderRadius: "12px" }}>
                    <CheckCircle size={20} color="var(--brand)" />
                  </div>
                  <div style={{ flex: 1 }}>
                    <CardTitle style={{ fontSize: "1.1rem", margin: "0 0 0.6rem 0" }}>
                      {typeof h === 'string' ? h : h.title}
                    </CardTitle>
                    {typeof h !== 'string' && h.description && (
                      <CardDescription style={{ fontSize: "0.9rem", marginBottom: "0.75rem" }}>
                        {h.description}
                      </CardDescription>
                    )}
                    {typeof h !== 'string' && h.points && h.points.length > 0 && (
                      <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: "0.4rem" }}>
                        {h.points.map((point, pi) => (
                          <li key={pi} style={{ display: "flex", alignItems: "flex-start", gap: "0.5rem", fontSize: "0.85rem", color: "var(--text-secondary)", lineHeight: 1.5 }}>
                            <span style={{ color: "var(--brand)", fontWeight: 700, flexShrink: 0, marginTop: "1px" }}>›</span>
                            {point}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </PremiumCard>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 2.5 CUSTOM CONTENT */}
      {children && (
        <section style={{ padding: "0 20px 80px" }}>
          <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
            {children}
          </div>
        </section>
      )}

      {/* 3. SIMPLE CTA */}
      <section style={{ padding: "80px 20px" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <div style={simpleCtaStyle}>
            <h2 style={{ fontSize: "1.8rem", fontWeight: 700 }}>Ready to revolutionize your {label.toLowerCase()}?</h2>
            <button className="btn-primary" style={{ padding: "1rem 2rem" }} onClick={() => navigate("/contact")}>
              Work with Us <ArrowRight size={18} style={{ marginLeft: "8px" }} />
            </button>
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 900px) {
          .responsive-grid { grid-template-columns: 1fr !important; text-align: center; gap: 3rem !important; }
          .floating-grid { grid-template-columns: 1fr !important; }
          .label-chip { margin-left: auto; margin-right: auto; }
          .btn-group { justify-content: center !important; flex-wrap: wrap; }
          .solution-hero-section { padding-top: 100px !important; padding-bottom: 2rem !important; }
          .dashboard-mock { height: 300px !important; }
          .glass-panel { padding: 2rem !important; border-radius: 24px !important; gap: 2rem !important; }
          .visual-wrapper { min-height: 300px !important; margin-top: 2rem; }
        }
        @media (max-width: 480px) {
          .solution-hero-section { padding-top: 80px !important; }
          .btn-group button { width: 100%; }
          .glass-panel h1 { font-size: 2rem !important; }
        }
      `}</style>
    </div>
  );
};

// --- Sub-Components & Styles ---

const heroHeadlineStyle = {
  fontSize: "clamp(2.25rem, 6.5vw, 4rem)",
  fontWeight: 800,
  lineHeight: 1.05,
  marginBottom: "1.25rem",
  fontFamily: "var(--font-heading)",
  letterSpacing: "-0.04em"
};

const heroSubStyle = {
  fontSize: "clamp(1.1rem, 2vw, 1.25rem)",
  color: "var(--text-secondary)",
  maxWidth: "600px",
  lineHeight: 1.5,
  marginBottom: "2rem"
};

const btnGroupStyle = {
  display: "flex",
  gap: "1rem",
  alignItems: "center"
};

const btnSecondaryStyle = {
  background: "transparent",
  border: "1px solid var(--border)",
  color: "var(--text-primary)",
  padding: "0.875rem 1.75rem",
  borderRadius: "12px",
  fontWeight: 600,
  cursor: "pointer",
  display: "flex",
  alignItems: "center",
  gap: "8px",
  transition: "all 0.3s ease"
};

const visualWrapperStyle = {
  position: "relative",
  display: "flex",
  justifyContent: "center",
  alignItems: "center"
};

const highlightCardStyle = {
  padding: "2rem",
  background: "var(--bg-card-alt)",
  borderRadius: "20px",
  border: "1px solid var(--border-subtle)",
  display: "flex",
  alignItems: "center",
  gap: "1.25rem",
  transition: "all 0.3s ease"
};

const iconBoxStyle = {
  width: "40px",
  height: "40px",
  background: "var(--brand-dim)",
  borderRadius: "10px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center"
};

const simpleCtaStyle = {
  padding: "3rem 4rem",
  background: "var(--bg-card)",
  borderRadius: "30px",
  border: "1px solid var(--border)",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  gap: "2rem",
  flexWrap: "wrap"
};

const dashboardMockStyle = {
  width: "100%",
  minHeight: "450px",
  height: "auto",
  borderRadius: "24px",
  overflow: "hidden",
  background: "var(--bg-card)",
  border: "1px solid var(--border)",
  boxShadow: "0 40px 100px rgba(0,0,0,0.3)"
};

const glassPanelStyle = {
  display: "flex",
  alignItems: "center",
  gap: "3rem",
  padding: "4rem",
  borderRadius: "40px",
  background: "rgba(255, 255, 255, 0.03)",
  backdropFilter: "blur(20px)",
  border: "1px solid rgba(255, 255, 255, 0.08)",
  position: "relative",
  zIndex: 1,
  flexWrap: "wrap"
};

const glassBgDecoration = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: "100%",
  height: "40%",
  background: "radial-gradient(circle at center, var(--brand-dim) 0%, transparent 70%)",
  opacity: 0.4,
  zIndex: 0
};

// --- Visual Placeholders ---

const DefaultVisual = ({ type = "default" }) => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <div style={{
      width: "300px",
      height: "300px",
      background: "linear-gradient(45deg, var(--brand), transparent)",
      borderRadius: "40px",
      transform: "rotate(15deg)",
      opacity: 0.2,
      filter: "blur(40px)"
    }} />
    <motion.div
      animate={{ y: [0, -10, 0] }}
      transition={{ duration: 4, repeat: Infinity }}
      style={{ position: "absolute", width: "200px", height: "250px", background: "var(--bg-card)", border: "1px solid var(--brand)", borderRadius: "20px", boxShadow: "0 20px 40px rgba(0,0,0,0.3)" }}
    />
  </div>
);

const FloatingCardsVisual = () => (
  <div style={{ width: "100%", height: "100%" }}>
    {[1, 2, 3].map((n) => (
      <motion.div
        key={n}
        animate={{ y: [0, -15, 0], x: [0, n * 5, 0] }}
        transition={{ duration: 5 + n, repeat: Infinity, delay: n * 0.5 }}
        style={{
          position: "absolute",
          top: `${20 + n * 15}%`,
          left: `${10 + n * 10}%`,
          width: "220px",
          height: "140px",
          background: "var(--glass-bg)",
          backdropFilter: "blur(10px)",
          border: "1px solid var(--border)",
          borderRadius: "16px",
          padding: "1.5rem",
          boxShadow: "0 10px 30px rgba(0,0,0,0.2)"
        }}
      >
        <div style={{ width: "30px", height: "30px", background: "var(--brand)", borderRadius: "6px", marginBottom: "1rem" }} />
        <div style={{ width: "70%", height: "8px", background: "var(--border)", borderRadius: "4px", marginBottom: "0.5rem" }} />
        <div style={{ width: "40%", height: "8px", background: "var(--border)", borderRadius: "4px" }} />
      </motion.div>
    ))}
  </div>
);

export default SolutionPageLayout;
