import { motion } from "framer-motion";
import { Eye, Heart, Target } from "lucide-react";
import { useNavigate } from "react-router-dom";
import aboutBg from "../assets/aboutusbackground.jpg";
import TechInfrastructureBackground from "./TechInfrastructureBackground";
import ZoomParallax from "./ZoomParallax";
import ImageAutoSlider from "./ui/ImageAutoSlider";
import ImageGallery from "./ui/ImageGallery";
import PremiumCard, { CardIcon, CardTitle, CardDescription } from "./PremiumCard";

// Import all team images from assets folder
const teamImages = Object.values(
  import.meta.glob("../assets/aboutimg/Our Team/*.{png,jpg,jpeg,PNG,JPEG,JPG}", {
    eager: true,
    import: "default",
  })
);

// Import all gallery images from aboutimg folder (simplified glob)
const galleryImagesEntries = import.meta.glob("../assets/aboutimg/*", {
  eager: true,
  import: "default",
});

// Convert to array of objects and sort so groupimg is first
const galleryImages = Object.entries(galleryImagesEntries)
  .map(([path, url]) => ({
    path,
    url,
    isGroup: path.includes("groupimg"),
  }))
  .sort((a, b) => (b.isGroup ? 1 : 0) - (a.isGroup ? 1 : 0));

const cards = [
  {
    Icon: Target,
    accent: "#2563eb",
    label: "Our Mission",
    title: "Delivering Outcomes,\nNot Just Software",
    desc: "From custom software and application hosting to AI-powered systems and IT consulting, our mission is to empower businesses with the tools they need to grow, compete, and succeed in a rapidly evolving digital world.",
  },
  {
    Icon: Eye,
    accent: "#0ea5e9",
    label: "Our Vision",
    title: "Defining the Standard\nfor AI-Driven Development",
    desc: "To become the region's most trusted technology partner — setting the benchmark for intelligent automation, user-centric design, and enterprise software excellence.",
  },
  {
    Icon: Heart,
    accent: "#6366f1",
    label: "Our Values",
    title: "Transparency, Quality,\nand Client Success",
    desc: "We operate with integrity at every level — clear communication, clean architecture, and an unwavering commitment to delivering work we're proud to stand behind.",
  },
];

const About = ({ theme }) => {
  const navigate = useNavigate();
  return (
    <section
      id="about"
      style={{ background: "var(--bg-subtle)", position: "relative", overflow: "hidden" }}
    >
      {/* Hero Section */}
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "90vh",
          minHeight: "450px", 
          display: "flex",
          flexDirection: "column",
          backgroundImage: `url(${aboutBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          marginBottom: "5rem",
          WebkitMaskImage: "linear-gradient(to bottom, black 80%, transparent 100%)",
          maskImage: "linear-gradient(to bottom, black 80%, transparent 100%)",
        }}
        className="about-hero"
      >
        {/* Grey Overlay (Light Mode) */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: theme === "light"
              ? "linear-gradient(to right, rgba(226, 232, 240, 0.85) 0%, rgba(226, 232, 240, 0.2) 100%)"
              : "linear-gradient(to right, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.4) 100%)",
            backdropFilter: "none",
            WebkitBackdropFilter: "none",
            zIndex: 1,
          }}
        />

        {/* Bottom Fade (Adaptive) */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: "220px",
            background: theme === "light"
              ? "linear-gradient(to top, #ffffff, transparent)"
              : "linear-gradient(to top, var(--bg-subtle), transparent)",
            zIndex: 2,
          }}
        />

        <div
          style={{
            maxWidth: "1200px",
            margin: "auto",
            padding: "5rem 1.5rem 60px",
            width: "100%",
            position: "relative",
            zIndex: 3,
          }}
        >
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            style={{ maxWidth: "700px" }}
          >
            <h2
              className="section-title"
              style={{
                marginBottom: "1.5rem",
                color: theme === "light" ? "var(--text-primary)" : "#fff",
                fontSize: "clamp(2.5rem, 5vw, 4rem)",
                lineHeight: 1.1,
              }}
            >
              Bridging Complex Problems
              <br />
              with Precise Digital <span>Solutions</span>
            </h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="section-subtitle"
              style={{
                color: theme === "light" ? "var(--text-secondary)" : "rgba(255,255,255,0.9)",
                fontSize: "1.125rem",
                lineHeight: 1.6,
                textShadow: theme === "light" ? "none" : "0 2px 4px rgba(0,0,0,0.3)",
              }}
            >
              ASI Tech is a technology solutions company specializing in software development, cloud infrastructure, artificial intelligence, and business automation. We help organizations accelerate digital transformation through innovative, scalable, and secure technology solutions. From custom software and application hosting to AI-powered systems and IT consulting, our mission is to empower businesses with the tools they need to grow, compete, and succeed in a rapidly evolving digital world.
            </motion.p>
          </motion.div>
        </div>
      </div>

      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "0 1.5rem 2rem",
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* Cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "1.5rem",
          }}
        >
          {cards.map((card, i) => (
            <PremiumCard
              key={card.label}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: i * 0.12 }}
              className="card-mixed"
              padding="2.5rem 2rem"
            >
              {/* Icon */}
              <CardIcon color={card.accent} variant="hexagon">
                <card.Icon size={24} />
              </CardIcon>

              {/* Label */}
              <span
                style={{
                  fontSize: "0.6875rem",
                  fontWeight: 600,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: card.accent,
                  fontFamily: "var(--font-heading)",
                  display: "block",
                  marginBottom: "0.5rem"
                }}
              >
                {card.label}
              </span>

              {/* Title */}
              <CardTitle style={{ fontSize: "1.25rem", whiteSpace: "pre-line" }}>
                {card.title}
              </CardTitle>

              {/* Desc */}
              <CardDescription>
                {card.desc}
              </CardDescription>
            </PremiumCard>
          ))}
        </div>

        {/* Bottom strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          style={{
            marginTop: "4rem",
            padding: "2rem 2.5rem",
            background: "var(--bg-card)",
            border: "1px solid var(--border)",
            borderRadius: "1rem",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "2rem",
            flexWrap: "wrap",
          }}
        >
          <div>
            <p
              style={{
                fontSize: "1.0625rem",
                fontWeight: 600,
                color: "var(--text-primary)",
                marginBottom: "0.25rem",
                fontFamily: "var(--font-heading)",
                letterSpacing: "-0.02em",
              }}
            >
              Ready to build something remarkable?
            </p>
            <p
              style={{
                fontSize: "0.9rem",
                color: "var(--text-secondary)",
                margin: 0,
              }}
            >
              From initial concept to production deployment — we handle the full
              journey.
            </p>
          </div>
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => navigate("/contact")}
            className="btn-primary"
            style={{ whiteSpace: "nowrap", flexShrink: 0 }}
          >
            Start a Conversation
          </motion.button>
        </motion.div>
      </div>


      {/* Our Team Section Wrapper */}
      <section
        style={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          background: theme === "light" ? "var(--bg-subtle)" : "#000",
          position: "relative",
          overflow: "hidden",
          padding: "6rem 0",
        }}
      >
        {/* Background Decorative Element */}
        <div 
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: "100%",
            height: "100%",
            background: "radial-gradient(circle at center, rgba(37, 99, 235, 0.05) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />

        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            padding: "0 1.5rem 4rem",
            textAlign: "center",
            position: "relative",
            zIndex: 1,
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span 
              className="label-chip" 
              style={{ 
                marginBottom: "1.25rem", 
                background: "rgba(37, 99, 235, 0.1)",
                color: "#60a5fa",
                border: "1px solid rgba(37, 99, 235, 0.2)"
              }}
            >
              The People
            </span>
            <h2 className="section-title" style={{ marginBottom: "1.5rem", color: theme === "light" ? "var(--text-primary)" : "white" }}>
              Our <span>Team</span>
            </h2>
            <p 
              className="section-subtitle" 
              style={{ 
                maxWidth: "700px", 
                margin: "0 auto", 
                color: theme === "light" ? "var(--text-secondary)" : "rgba(255, 255, 255, 0.6)",
                fontSize: "1.1rem"
              }}
            >
              The minds behind the technology — a diverse team of engineers, designers, and strategists dedicated to building the future of digital infrastructure.
            </p>
          </motion.div>
        </div>

        <ImageAutoSlider theme={theme} images={teamImages} />
      </section>


      {/* How We Work & Methodology with Full-Width Tech Background */}
      <div
        style={{
          position: "relative",
          padding: "8rem 1.5rem",
          overflow: "hidden",
          background: "var(--bg-subtle)",
          borderTop: "1px solid var(--border-subtle)"
        }}
      >
        <TechInfrastructureBackground theme={theme} />

        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "4rem",
            alignItems: "start",
            position: "relative",
            zIndex: 1
          }}
        >
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="label-chip" style={{ marginBottom: "1.25rem" }}>
              Our Process
            </span>
            <h2 className="section-title" style={{ marginBottom: "1.5rem" }}>
              How We <span>Work</span>
            </h2>
            <p className="section-subtitle" style={{ fontSize: "1rem" }}>
              Our development process is built around clarity, scalability, and
              long-term maintainability. We start by understanding business
              requirements, followed by structured system design and architecture
              planning. Development is carried out using modular principles to
              ensure flexibility and future scalability. Each system is tested,
              optimized, and deployed with performance and reliability in mind.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            style={{
              background: "var(--bg-card)",
              border: "1px solid var(--border)",
              borderRadius: "1rem",
              padding: "2.5rem",
              position: "relative",
              overflow: "hidden",
              backdropFilter: "blur(12px)",
              WebkitBackdropFilter: "blur(12px)",
            }}
          >
            <span className="label-chip" style={{ marginBottom: "1.25rem" }}>
              Methodology
            </span>
            <h3
              style={{
                fontSize: "1.5rem",
                fontWeight: 600,
                color: "var(--text-primary)",
                marginBottom: "1rem",
                fontFamily: "var(--font-heading)",
              }}
            >
              Our Technical Approach
            </h3>
            <p
              style={{
                fontSize: "1rem",
                lineHeight: 1.7,
                color: "var(--text-secondary)",
                margin: 0,
              }}
            >
              We focus on building systems that are not only functional but also
              scalable and maintainable. Our approach emphasizes clean
              architecture, structured codebases, and efficient database design.
              We ensure that every system we build is ready to handle growth,
              increased users, and complex operations.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Gallery Section Header */}
      <div
        style={{
          maxWidth: "1200px",
          margin: "8rem auto 0",
          padding: "0 1.5rem 4rem",
          textAlign: "center",
          position: "relative",
          zIndex: 1,
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="label-chip" style={{ marginBottom: "1.25rem" }}>
            Visual Journey
          </span>
          <h2 className="section-title" style={{ marginBottom: "1.5rem" }}>
            <span>Gallery</span>
          </h2>
          <p className="section-subtitle" style={{ maxWidth: "700px", margin: "0 auto" }}>
            A glimpse into our projects, workspace, and the impact we create through technology.
          </p>
        </motion.div>
      </div>

      <ImageGallery theme={theme} images={galleryImages} />
    </section>
  );
};

export default About;

