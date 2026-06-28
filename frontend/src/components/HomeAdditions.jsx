import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import FocusStats from "./FocusStats";
import TechInfrastructureBackground from "./TechInfrastructureBackground";
import OptimizedImage from "./OptimizedImage";
import {
  Cpu,
  ShoppingCart,
  Truck,
  CreditCard,
  Users,
  Database,
  ArrowRight,
  Globe,
  ShieldCheck,
  Zap
} from "lucide-react";
import PremiumCard, { CardIcon, CardTitle, CardDescription } from "./PremiumCard";

// Component Images
import softwareImg from "../assets/componentimages/Softwaredevelopement.png";
import ecommerceImg from "../assets/componentimages/Ecommerce.png";
import logisticsImg from "../assets/componentimages/Logistics.png";
import paymentImg from "../assets/componentimages/Payment.png";
import crmImg from "../assets/componentimages/CRM.png";
import backendImg from "../assets/componentimages/Backend.png";
const capabilities = [
  {
    Icon: Cpu,
    title: "Custom Software Development",
    desc: "Tailored to business workflows for maximum efficiency.",
    bg: softwareImg,
    path: "/services/web-dev"
  },
  {
    Icon: ShoppingCart,
    title: "Multi-vendor E-commerce",
    desc: "Marketplace platforms built for scale and security.",
    bg: ecommerceImg,
    path: "/services/dynamic-site"
  },
  {
    Icon: Truck,
    title: "Logistics & Shipping Systems",
    desc: "End-to-end management for complex operations.",
    bg: logisticsImg,
    path: "/solutions/others"
  },
  {
    Icon: CreditCard,
    title: "Payment & Financial Systems",
    desc: "Secure gateway integration and financial processing.",
    bg: paymentImg,
    path: "/solutions/others"
  },
  {
    Icon: Users,
    title: "CRM & Process Automation",
    desc: "Tools to streamline customer and business processes.",
    bg: crmImg,
    path: "/solutions/others"
  },
  {
    Icon: Database,
    title: "Backend & API Architecture",
    desc: "Scalable infrastructure designed to handle growth.",
    bg: backendImg,
    path: "/services/web-dev"
  },
];

const featuredServices = [
  {
    Icon: Cpu,
    title: "AI & Automation",
    desc: "Integrate LLMs and predictive analytics into your core workflows.",
    path: "/ai/agentic-ai"
  },
  {
    Icon: Globe,
    title: "Web Development",
    desc: "Responsive, performant web applications built for reliability.",
    path: "/services/web-dev"
  },
  {
    Icon: ShieldCheck,
    title: "Security Engineering",
    desc: "Enterprise-grade security built in from day one.",
    path: "/services/hosting"
  },
];

const HomeAdditions = ({ theme }) => {
  return (
    <>
      {/* Core Focus / Impact Stats */}
      <FocusStats />

      {/* Our Capabilities */}
      <section className="section-pad circuit-bg" style={{ background: "var(--bg-subtle)" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 1.5rem", position: "relative", zIndex: 1 }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            style={{ marginBottom: "4rem" }}
          >
            <span className="label-chip" style={{ marginBottom: "1.25rem" }}>
              Expertise
            </span>
            <h2 className="section-title">Our <span>Capabilities</span></h2>
          </motion.div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "1.5rem",
            }}
          >
            {capabilities.map((cap, i) => (
              <Link to={cap.path} key={cap.title} style={{ textDecoration: "none" }}>
                <motion.div
                  initial={{
                    opacity: 0,
                    x: i % 2 === 0 ? -30 : 30,
                    y: 20
                  }}
                  whileInView={{
                    opacity: 1,
                    x: 0,
                    y: 0
                  }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{
                    duration: 0.6,
                    delay: i * 0.1,
                    ease: "easeOut"
                  }}
                  whileHover="hover"
                  className="card-glass card-mixed card-border-glow"
                  style={{
                    padding: "2.5rem 2rem",
                    display: "flex",
                    flexDirection: "column",
                    gap: "1.25rem",
                    position: "relative",
                    overflow: "hidden",
                    minHeight: "260px",
                    justifyContent: "space-between",
                    border: "none",
                    cursor: "pointer"
                  }}
                >
                  {/* Background Image with Theme-Adaptive Overlay */}
                  <div style={{ position: "absolute", inset: 0, zIndex: 0 }}>
                    <OptimizedImage
                      src={cap.bg}
                      alt={cap.title}
                      style={{ position: "absolute", inset: 0 }}
                      motionProps={{
                        variants: {
                          hover: { scale: 1.05 }
                        },
                        transition: { duration: 0.8, ease: "easeOut" }
                      }}
                    />
                    <div
                      style={{
                        position: "absolute",
                        inset: 0,
                        background: theme === "light"
                          ? "linear-gradient(to top, rgba(255, 255, 255, 0.98) 20%, rgba(28, 116, 187, 0.05) 100%)"
                          : "linear-gradient(to top, rgba(11, 19, 43, 0.98) 20%, rgba(11, 19, 43, 0.1) 100%)",
                        transition: "background 0.3s ease",
                      }}
                    />
                  </div>

                  <div
                    style={{
                      position: "relative",
                      zIndex: 1,
                      width: "48px",
                      height: "48px",
                      background: theme === "light" ? "rgba(28, 116, 187, 0.1)" : "rgba(0, 210, 255, 0.05)",
                      backdropFilter: "blur(12px)",
                      border: theme === "light" ? "1px solid rgba(28, 116, 187, 0.2)" : "1px solid rgba(0, 210, 255, 0.15)",
                      borderRadius: "14px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: theme === "light" ? "var(--brand)" : "var(--accent)",
                      boxShadow: theme === "dark" ? "0 0 15px rgba(0, 210, 255, 0.1)" : "0 8px 16px -4px rgba(0,0,0,0.1)"
                    }}
                  >
                    <cap.Icon size={24} />
                  </div>

                  <div style={{ position: "relative", zIndex: 1 }}>
                    <h3
                      style={{
                        fontSize: "1.35rem",
                        fontWeight: 700,
                        color: theme === "light" ? "var(--text-primary)" : "#fff",
                        marginBottom: "0.5rem",
                        fontFamily: "var(--font-heading)",
                        letterSpacing: "-0.02em",
                        textShadow: theme === "light" ? "0 1px 2px rgba(255,255,255,0.8)" : "0 1px 4px rgba(0,0,0,0.6)",
                      }}
                    >
                      {cap.title}
                    </h3>
                    <p
                      style={{
                        fontSize: "0.9375rem",
                        lineHeight: 1.6,
                        color: theme === "light" ? "var(--text-secondary)" : "rgba(255, 255, 255, 0.7)",
                        margin: 0,
                      }}
                    >
                      {cap.desc}
                    </p>
                  </div>
                </motion.div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Who We Are (About Preview) */}
      <section
        className="section-pad"
        style={{
          background: "var(--bg)",
          position: "relative",
          overflow: "hidden"
        }}
      >
        <TechInfrastructureBackground theme={theme} />
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 1.5rem", position: "relative", zIndex: 1 }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "4rem",
              alignItems: "center",
            }}
          >
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.5 }}
            >
              <span className="label-chip" style={{ marginBottom: "1.25rem" }}>
                Who We Are
              </span>
              <h2 className="section-title" style={{ marginBottom: "1.5rem" }}>
                Bridging Complex Problems with Precise Solutions
              </h2>
              <p className="section-subtitle" style={{ marginBottom: "2rem" }}>
                ASI Tech is a technology solutions company specializing in software development, cloud infrastructure, artificial intelligence, and business automation. We help organizations accelerate digital transformation through innovative, scalable, and secure technology solutions.
              </p>
              <Link
                to="/about"
                className="btn-primary"
                style={{ textDecoration: "none" }}
              >
                Learn More About Us <ArrowRight size={16} />
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="card-glass"
              style={{ padding: "2.5rem" }}
            >
              <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
                {[
                  { label: "Our Mission", value: "Delivering outcomes, not just software." },
                  { label: "Our Vision", value: "Setting the benchmark for enterprise excellence." },
                ].map((item) => (
                  <div key={item.label}>
                    <h4 style={{
                      fontSize: "0.75rem",
                      fontWeight: 700,
                      textTransform: "uppercase",
                      color: "var(--brand)",
                      letterSpacing: "0.1em",
                      marginBottom: "0.5rem"
                    }}>
                      {item.label}
                    </h4>
                    <p style={{ fontSize: "1.125rem", color: "var(--text-primary)", fontWeight: 500, margin: 0 }}>
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Services (Features Preview) */}
      <section id="services" className="section-pad" style={{ background: "var(--bg-subtle)" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 1.5rem" }}>
          <div style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            marginBottom: "4rem",
            flexWrap: "wrap",
            gap: "2rem"
          }}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.5 }}
            >
              <span className="label-chip" style={{ marginBottom: "1.25rem" }}>
                What We Offer
              </span>
              <h2 className="section-title">Featured Services</h2>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Link
                to="/services"
                className="btn-ghost"
                style={{ textDecoration: "none" }}
              >
                View All Services <ArrowRight size={16} />
              </Link>
            </motion.div>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: "1.5rem",
            }}
          >
            {featuredServices.map((service, i) => (
              <Link to={service.path} key={service.title} style={{ textDecoration: "none" }}>
                <PremiumCard
                  initial={{
                    opacity: 0,
                    y: 40,
                    scale: 0.95
                  }}
                  whileInView={{
                    opacity: 1,
                    y: 0,
                    scale: 1
                  }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{
                    duration: 0.6,
                    delay: i * 0.15,
                    ease: "easeOut"
                  }}
                  className="card-mixed"
                  style={{ height: "100%" }}
                  padding="2rem"
                >
                  <CardIcon color="var(--brand)" variant="hexagon">
                    <service.Icon size={24} />
                  </CardIcon>
                  <CardTitle style={{ fontSize: "1.25rem" }}>
                    {service.title}
                  </CardTitle>
                  <CardDescription>
                    {service.desc}
                  </CardDescription>
                </PremiumCard>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Our Technology (Tools Preview) */}
      <section className="section-pad" style={{ background: "var(--bg)" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 1.5rem" }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            style={{ textAlign: "center", marginBottom: "4rem" }}
          >
            <span className="label-chip" style={{ marginBottom: "1.25rem" }}>
              Our Stack
            </span>
            <h2 className="section-title" style={{ marginBottom: "1.5rem" }}>
              Engineered with Modern Technology
            </h2>
            <div style={{ display: "flex", justifyContent: "center", gap: "1rem", flexWrap: "wrap" }}>
              {[
                "MERN Stack",
                "Python + FastAPI",
                "Next.js Full-Stack",
                "AI / ML Pipelines",
              ].map((stack) => (
                <span
                  key={stack}
                  style={{
                    padding: "0.5rem 1.25rem",
                    background: "var(--bg-subtle)",
                    border: "1px solid var(--border)",
                    borderRadius: "999px",
                    fontSize: "0.875rem",
                    fontWeight: 500,
                    color: "var(--text-secondary)",
                  }}
                >
                  {stack}
                </span>
              ))}
            </div>
            <div style={{ marginTop: "3rem" }}>
              <Link
                to="/tools"
                className="btn-primary"
                style={{ textDecoration: "none" }}
              >
                Explore Full Stack <ArrowRight size={16} />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default HomeAdditions;

