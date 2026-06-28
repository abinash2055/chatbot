import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import PremiumCard from "./PremiumCard";

const INTRO_STYLE_ID = "faq-animations";

const faqs = [
  {
    question: "How do you decide which problems to solve first?",
    answer: "We map opportunities across impact, feasibility, and effort, then prototype the riskiest assumption within 72 hours to make sure we are shipping momentum, not guesswork.",
    meta: "Discovery",
  },
  {
    question: "What does collaboration look like once we start?",
    answer: "A dedicated trio of design, engineering, and strategy meets daily in a shared async dashboard. Decisions are recorded in-line, so the team, stakeholders, and audit trail stay perfectly aligned.",
    meta: "Collaboration",
  },
  {
    question: "Can you adapt to an existing design system or stack?",
    answer: "Yes. We map tokens, components, and build steps into our pipeline on day one. If a gap appears, we patch the system with regression tests so velocity never compromises fidelity.",
    meta: "Systems",
  },
  {
    question: "How is quality validated before release?",
    answer: "Accessibility sweeps, automated visual diffs, and performance budgets run on every merge. We ship only after the experience hits the expected thresholds on real devices.",
    meta: "Quality",
  },
];

const FAQ = ({ theme }) => {
  const [introReady, setIntroReady] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [hasEntered, setHasEntered] = useState(false);

  useEffect(() => {
    if (typeof document === "undefined") return;
    if (document.getElementById(INTRO_STYLE_ID)) return;
    const style = document.createElement("style");
    style.id = INTRO_STYLE_ID;
    style.innerHTML = `
      @keyframes faq1-fade-up {
        0% { transform: translate3d(0, 20px, 0); opacity: 0; }
        100% { transform: translate3d(0, 0, 0); opacity: 1; }
      }
      @keyframes faq1-beam-spin {
        0% { transform: rotate(0deg) scale(1); }
        100% { transform: rotate(360deg) scale(1); }
      }
      @keyframes faq1-pulse {
        0% { transform: scale(0.7); opacity: 0.55; }
        60% { opacity: 0.1; }
        100% { transform: scale(1.25); opacity: 0; }
      }
      @keyframes faq1-meter {
        0%, 20% { transform: scaleX(0); transform-origin: left; }
        45%, 60% { transform: scaleX(1); transform-origin: left; }
        80%, 100% { transform: scaleX(0); transform-origin: right; }
      }
      @keyframes faq1-tick {
        0%, 30% { transform: translateX(-6px); opacity: 0.4; }
        50% { transform: translateX(2px); opacity: 1; }
        100% { transform: translateX(20px); opacity: 0; }
      }
      .faq-fade {
        opacity: 0;
        transform: translate3d(0, 24px, 0);
        transition: opacity 700ms ease, transform 700ms ease;
      }
      .faq-fade--ready {
        animation: faq1-fade-up 860ms cubic-bezier(0.22, 0.68, 0, 1) forwards;
      }
    `;

    document.head.appendChild(style);

    return () => {
      if (style.parentNode) style.remove();
    };
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") {
      setIntroReady(true);
      return;
    }
    const frame = window.requestAnimationFrame(() => setIntroReady(true));
    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") {
      setHasEntered(true);
      return;
    }

    let timeout;
    const onLoad = () => {
      timeout = window.setTimeout(() => setHasEntered(true), 120);
    };

    if (document.readyState === "complete") {
      onLoad();
    } else {
      window.addEventListener("load", onLoad, { once: true });
    }

    return () => {
      window.removeEventListener("load", onLoad);
      window.clearTimeout(timeout);
    };
  }, []);

  const toggleQuestion = (index) => setActiveIndex((prev) => (prev === index ? -1 : index));

  return (
    <section
      id="faq"
      style={{
        background: "var(--bg)",
        position: "relative",
        overflow: "hidden",
        padding: "4rem 0",
      }}
    >
      <div
        className={`relative z-10 mx-auto flex max-w-3xl flex-col gap-8 ${hasEntered ? "faq-fade--ready" : "faq-fade"}`}
        style={{ width: "100%", padding: "0 1.5rem" }}
      >
        <header className="flex flex-col gap-5 items-start mb-2">
          <div className="flex items-center gap-3">
            <span
              style={{
                position: "relative",
                display: "inline-flex",
                alignItems: "center",
                gap: "0.5rem",
                overflow: "hidden",
                border: `1px solid ${theme === "dark" ? "rgba(255,255,255,0.12)" : "rgba(17,17,17,0.12)"}`,
                background: theme === "dark" ? "rgba(12,12,12,0.42)" : "rgba(248,250,252,0.88)",
                color: theme === "dark" ? "rgba(248,250,252,0.92)" : "rgba(15,23,42,0.78)",
                letterSpacing: "0.3em",
                borderRadius: "9999px",
                padding: "0.6rem 1.25rem",
                fontSize: "0.65rem",
              }}
            >
              <span
                style={{
                  position: "absolute",
                  inset: "-110%",
                  pointerEvents: "none",
                  borderRadius: "50%",
                  opacity: 0.4,
                  animation: "faq1-beam-spin 18s linear infinite",
                  background: `conic-gradient(from 160deg, ${theme === "dark" ? "rgba(226,232,240,0.25), transparent 32%, rgba(148,163,184,0.22) 58%, transparent 78%, rgba(148,163,184,0.18)" : "rgba(15,23,42,0.18), transparent 30%, rgba(71,85,105,0.18) 58%, transparent 80%, rgba(15,23,42,0.14)"})`,
                }}
              />
              <span
                style={{
                  position: "absolute",
                  inset: "-110%",
                  pointerEvents: "none",
                  borderRadius: "50%",
                  border: "1px solid currentColor",
                  opacity: 0.15,
                  animation: "faq1-pulse 3.4s ease-out infinite",
                }}
              />
              <span style={{ position: "relative", zIndex: 1, fontWeight: 600 }}>SIGNAL FAQ</span>
              <span
                style={{
                  position: "relative",
                  zIndex: 1,
                  flex: "1 1 auto",
                  height: "1px",
                  background: "linear-gradient(90deg, transparent, currentColor 35%, transparent 85%)",
                  transform: "scaleX(0)",
                  transformOrigin: "left",
                  animation: "faq1-meter 5.8s ease-in-out infinite",
                  opacity: 0.7,
                  width: "2rem",
                  margin: "0 0.5rem"
                }}
              />
              <span
                style={{
                  position: "relative",
                  zIndex: 1,
                  width: "0.45rem",
                  height: "0.45rem",
                  borderRadius: "9999px",
                  background: "currentColor",
                  boxShadow: `0 0 0 4px ${theme === "dark" ? "rgba(255,255,255,0.1)" : "rgba(15,15,15,0.08)"}`,
                  animation: "faq1-tick 3.2s ease-in-out infinite",
                }}
              />
            </span>
          </div>

          <h2 className="section-title">
            Focus on the signal,<br />not the noise.
          </h2>
          <p className="section-subtitle">
            Everything you need to know about partnering with our team, condensed into calm clarity.
          </p>
        </header>

        <ul className="flex flex-col gap-4 list-none p-0">
          {faqs.map((item, index) => {
            const open = activeIndex === index;
            const panelId = `faq-panel-${index}`;
            const buttonId = `faq-trigger-${index}`;

            return (
              <PremiumCard
                as="li"
                key={item.question}
                padding="0"
                hoverEffect={true}
                glow={true}
                className="card-mixed"
                style={{
                  listStyle: "none",
                }}
              >
                <button
                  type="button"
                  id={buttonId}
                  aria-controls={panelId}
                  aria-expanded={open}
                  onClick={() => toggleQuestion(index)}
                  className="relative w-full flex items-start gap-4 sm:gap-5 px-5 py-5 sm:px-6 sm:py-6 text-left bg-transparent border-none cursor-pointer outline-none z-10"
                >
                  <span
                    className="relative flex items-center justify-center shrink-0"
                    style={{
                      width: "3rem",
                      height: "3rem",
                      borderRadius: "50%",
                      border: "1px solid var(--border)",
                      background: "var(--bg-subtle)",
                      transition: "transform 0.5s ease",
                      transform: open ? "scale(1.05)" : "scale(1)",
                    }}
                  >
                    <span
                      style={{
                        position: "absolute",
                        inset: 0,
                        borderRadius: "50%",
                        border: "1px solid var(--border)",
                        opacity: 0.3,
                        animation: open ? "ping 1.5s cubic-bezier(0, 0, 0.2, 1) infinite" : "none",
                      }}
                    />
                    <svg
                      style={{
                        width: "1.25rem",
                        height: "1.25rem",
                        color: "var(--text-primary)",
                        transition: "transform 0.5s ease",
                        transform: open ? "rotate(45deg)" : "rotate(0deg)",
                      }}
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M12 5v14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                      <path d="M5 12h14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                    </svg>
                  </span>

                  <div className="flex flex-1 flex-col gap-4">
                    <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:justify-between">
                      <h3
                        style={{
                          fontSize: "1.125rem",
                          fontWeight: 500,
                          color: "var(--text-primary)",
                          fontFamily: "var(--font-heading)",
                        }}
                      >
                        {item.question}
                      </h3>
                      {item.meta && (
                        <span
                          className="sm:ml-auto"
                          style={{
                            display: "inline-flex",
                            alignItems: "center",
                            border: "1px solid var(--border)",
                            borderRadius: "999px",
                            padding: "0.25rem 0.75rem",
                            fontSize: "0.625rem",
                            textTransform: "uppercase",
                            letterSpacing: "0.2em",
                            color: "var(--text-tertiary)",
                            alignSelf: "flex-start",
                          }}
                        >
                          {item.meta}
                        </span>
                      )}
                    </div>

                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      style={{
                        overflow: "hidden",
                        transition: "max-height 0.5s ease-out, opacity 0.5s ease-out",
                        maxHeight: open ? "500px" : "0px",
                        opacity: open ? 1 : 0,
                      }}
                    >
                      <p
                        style={{
                          fontSize: "0.9375rem",
                          color: "var(--text-secondary)",
                          lineHeight: 1.7,
                          paddingRight: "1rem",
                        }}
                      >
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </button>
              </PremiumCard>
            );
          })}
        </ul>
      </div>
    </section>
  );
};

export default FAQ;
