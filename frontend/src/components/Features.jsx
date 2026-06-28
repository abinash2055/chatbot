import { motion } from "framer-motion";
import {
  Cloud,
  Cpu,
  Globe,
  Smartphone,
  Code2,
  Database,
  Search,
  Settings,
  Users,
  ShieldCheck,
  Zap,
  BarChart3,
  CheckCircle,
  ArrowRight,
  Monitor,
  Layout,
  Layers,
  Repeat,
  LifeBuoy,
  Briefcase,
  Stethoscope,
  Plane,
  ShoppingBag,
  GraduationCap
} from "lucide-react";
import { SiReact, SiDjango, SiDocker, SiFlutter, SiNextdotjs } from "react-icons/si";
import { FaAws, FaNodeJs } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { toolUsed } from "../data/Tool";
import servicePageImg from "../assets/servicepage.png";
import StatusTag from "./StatusTag";
import OptimizedImage from "./OptimizedImage";
import PremiumCard, { CardIcon, CardTitle, CardDescription } from "./PremiumCard";



const services = [
  {
    Icon: Cloud,
    title: "High-Performance Hosting",
    desc: "Fast, secure, and scalable hosting solutions designed to keep your business online 24/7 with optimal performance and reliability.",
  },
  {
    Icon: Layout,
    title: "Custom Web Applications",
    desc: "We build powerful web systems tailored to your workflows—from admin dashboards to full-scale SaaS platforms.",
  },
  {
    Icon: Cpu,
    title: "AI-Powered Subdomain Systems",
    desc: "Deploy AI tools, chatbots, and automation modules on dedicated subdomains (e.g., ai.yourdomain.com) without affecting your core system.",
  },
  {
    Icon: Smartphone,
    title: "Mobile Apps That Perform",
    desc: "High-quality Android and iOS applications focused on performance, usability, and seamless user experience.",
  },
  {
    Icon: Globe,
    title: "Flexible WordPress Solutions",
    desc: "Custom WordPress websites optimized for speed, SEO, and easy content management.",
  },
  {
    Icon: Repeat,
    title: "Dynamic & Interactive Websites",
    desc: "Database-driven websites with real-time content, user interaction, and scalable backend integration.",
  },
];

const processSteps = [
  { title: "Requirement Analysis", desc: "Understand business goals and technical needs", Icon: Search },
  { title: "Planning & Strategy", desc: "Define architecture and roadmap", Icon: Layers },
  { title: "Design & Development", desc: "Build scalable and user-friendly systems", Icon: Code2 },
  { title: "Testing & QA", desc: "Ensure performance, security, and reliability", Icon: ShieldCheck },
  { title: "Deployment", desc: "Smooth and efficient launch", Icon: Zap },
  { title: "Support & Maintenance", desc: "Continuous updates and optimization", Icon: LifeBuoy },
];

const whyChooseUs = [
  { title: "Results-Driven Approach", desc: "Focus on measurable business outcomes", Icon: BarChart3 },
  { title: "Scalable Architecture", desc: "Systems built to grow with your business", Icon: Database },
  { title: "Client-Centric Development", desc: "Tailored solutions, not templates", Icon: Users },
  { title: "Ongoing Support", desc: "Continuous improvement and maintenance", Icon: Settings },
];

const industries = [
  { name: "E-commerce", Icon: ShoppingBag },
  { name: "Education", Icon: GraduationCap },
  { name: "Healthcare", Icon: Stethoscope },
  { name: "Travel & Logistics", Icon: Plane },
  { name: "Business Automation", Icon: Briefcase },
];

const techStack = [
  { name: "React", Icon: SiReact, color: "#61DAFB" },
  { name: "Next.js", Icon: SiNextdotjs, color: "var(--text-primary)" },
  { name: "Node.js", Icon: FaNodeJs, color: "#339933" },
  { name: "Django", Icon: SiDjango, color: "#092E20" },
  { name: "Flutter", Icon: SiFlutter, color: "#02569B" },
  { name: "AWS", Icon: FaAws, color: "#FF9900" },
  { name: "Docker", Icon: SiDocker, color: "#2496ED" },
];

const Features = ({ theme }) => {
  const navigate = useNavigate();

  return (
    <div style={{ background: "var(--bg)", color: "var(--text-primary)", position: "relative" }}>

      {/* 1. HERO SECTION */}
      <section className="section-pad circuit-bg" style={{ 
        minHeight: "calc(100vh - 70px)", 
        display: "flex",
        alignItems: "center",
        padding: "80px 20px", 
        position: "relative", 
        overflow: "hidden",
      }}>
        <div className="logo-glow-mesh" />
        
        {/* Bottom Fade Effect */}
        <div style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: "150px",
          background: "linear-gradient(to bottom, transparent, var(--bg-subtle))",
          zIndex: 1,
          pointerEvents: "none"
        }} />

        <div style={{ 
          maxWidth: "1400px", 
          margin: "0 auto", 
          padding: "0 1.5rem", 
          display: "grid", 
          gridTemplateColumns: "1.05fr 0.95fr", 
          gap: "4rem", 
          alignItems: "center",
          position: "relative",
          zIndex: 10
        }} className="responsive-grid">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="label-chip" style={{ marginBottom: "1.25rem" }}>Service Ecosystem</span>
            <h1 className="headline-technical" style={{ fontSize: "clamp(2.25rem, 6vw, 4.2rem)", marginBottom: "1.25rem" }}>
              <span>Precision Systems</span>
              Engineered for <br />
              <em style={{ 
                fontStyle: "normal", 
                background: "linear-gradient(135deg, var(--brand), var(--accent))",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                display: "inline-block"
              }}>Business Scale</em>
            </h1>
            <p className="section-subtitle" style={{ marginBottom: "2rem", fontSize: "1.1rem", maxWidth: "600px", textAlign: "left", margin: "0 0 2rem 0" }}>
              From high-performance cloud hosting to agentic AI workflows, we provide the technical foundation for modern digital enterprises.
            </p>
            <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
              <button className="btn-primary" onClick={() => navigate("/contact")}>Start Project</button>
              <button className="btn-ghost" onClick={() => {
                const el = document.getElementById("solutions-grid");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}>View Inventory</button>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            style={{ position: "relative" }}
          >
            <div className="card-glass" style={{ padding: "0.75rem", borderRadius: "2rem", overflow: "hidden", border: "1px solid var(--accent-glow)" }}>
              <OptimizedImage
                src={servicePageImg}
                alt="Service Overview"
                borderRadius="1.5rem"
                aspectRatio="16 / 10"
              />
            </div>
          </motion.div>
        </div>
      </section>
 
       {/* 2. SERVICES GRID */}
       <section id="solutions-grid" className="section-pad" style={{ background: "var(--bg-subtle)" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 1.5rem" }}>
          <div style={{ textAlign: "center", marginBottom: "5rem" }}>
            <span className="label-chip" style={{ marginBottom: "1rem" }}>Solutions</span>
            <h2 className="section-title">Comprehensive <span>Inventory</span></h2>
          </div>
          <div className="bento-grid" style={{ gridAutoFlow: "dense" }}>
            {services.map((service, i) => {
              // Gapless 12-col spans for 6 items:
              // i=0: 8, i=1: 4 (Row 1)
              // i=2,3,4: 4,4,4 (Row 2)
              // i=5: 12 (Row 3)
              let spanClass = "bento-item";
              if (i === 0) spanClass = "bento-item-lg";
              if (i === 5) spanClass = "bento-item-full";

              const isLarge = i === 0 || i === 5;
              return (
                <div key={service.title} className={spanClass}>
                  <PremiumCard
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    style={{ height: "100%" }}
                    className="card-mixed"
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", marginBottom: "1.5rem" }}>
                      <CardIcon variant="hexagon" color={isLarge ? "var(--accent)" : "var(--brand)"}>
                        <service.Icon size={24} />
                      </CardIcon>
                      <span style={{ fontSize: "0.6rem", fontWeight: 700, color: "var(--text-tertiary)", letterSpacing: "0.1em" }}>
                        STATUS: ACTIVE_0{i+1}
                      </span>
                    </div>
                    <CardTitle style={{ fontSize: isLarge ? "1.5rem" : "1.25rem" }}>{service.title}</CardTitle>
                    <CardDescription style={{ maxWidth: isLarge ? "80%" : "100%" }}>{service.desc}</CardDescription>
                  </PremiumCard>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. HOW WE WORK (HORIZONTAL W-ZIGZAG) */}
      <section className="section-pad" style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        background: "var(--bg)",
        overflow: "hidden"
      }}>
        <div style={{ maxWidth: "1250px", margin: "0 auto", width: "100%", padding: "0 1.5rem" }}>
          <div style={{ textAlign: "center", marginBottom: "8rem" }}>
            <span className="label-chip" style={{ marginBottom: "1rem" }}>Streamlined Workflow</span>
            <h2 className="section-title">How We Bring Your Vision to Life</h2>
          </div>

          <div style={{ position: "relative", width: "100%", marginTop: "6rem" }}>
            {/* Horizontal Zigzag Line (Desktop) */}
            <svg
              className="hidden-mobile"
              viewBox="0 0 1000 400"
              style={{ position: "absolute", top: "50%", left: 0, width: "100%", transform: "translateY(-50%)", pointerEvents: "none", opacity: 0.3 }}
            >
              <path
                d="M 50,100 L 230,300 L 410,100 L 590,300 L 770,100 L 950,300"
                fill="none"
                stroke="var(--brand)"
                strokeWidth="3"
                strokeDasharray="10 10"
              />
            </svg>

            <div style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              position: "relative",
              gap: "1rem",
              flexWrap: "nowrap"
            }} className="horizontal-zigzag-container">
              {processSteps.map((step, i) => (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, y: i % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, y: i % 2 === 0 ? -100 : 100 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  style={{
                    flex: "1 1 0",
                    display: "flex",
                    justifyContent: "center",
                    position: "relative",
                    zIndex: 2
                  }}
                >
                  <div className="card-glass" style={{
                    width: "180px",
                    height: "180px",
                    borderRadius: "50%",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    padding: "1.25rem",
                    textAlign: "center",
                    position: "relative",
                    border: "2px solid var(--brand-mid)",
                    background: "var(--glass-bg)",
                    boxShadow: "var(--glass-shadow)"
                  }}>
                    {/* Floating Step Number */}
                    <div style={{
                      position: "absolute",
                      top: "0",
                      right: "0",
                      background: "var(--brand)",
                      color: "white",
                      width: "28px",
                      height: "28px",
                      borderRadius: "50%",
                      fontSize: "0.75rem",
                      fontWeight: 800,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      boxShadow: "0 4px 10px rgba(37,99,235,0.3)"
                    }}>
                      {i + 1}
                    </div>

                    <div style={{
                      width: "40px",
                      height: "40px",
                      background: "var(--brand-dim)",
                      color: "var(--brand)",
                      borderRadius: "50%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      marginBottom: "0.5rem"
                    }}>
                      <step.Icon size={20} />
                    </div>

                    <h3 style={{ fontSize: "0.85rem", fontWeight: 700, marginBottom: "0.3rem", color: "var(--text-primary)", lineHeight: 1.2 }}>
                      {step.title}
                    </h3>
                    <p style={{ color: "var(--text-secondary)", fontSize: "0.65rem", lineHeight: 1.4, maxWidth: "140px" }}>
                      {step.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. WHY CHOOSE US */}
      <section className="section-pad" style={{ background: "var(--bg-subtle)" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 1.5rem", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "4rem", alignItems: "center" }}>
          <div>
            <span className="label-chip" style={{ marginBottom: "1rem" }}>Why Us</span>
            <h2 className="section-title" style={{ marginBottom: "1.5rem" }}>Engineering Excellence for Business Results</h2>
            <p className="section-subtitle" style={{ marginBottom: "2rem" }}>We don't just write code; we build business solutions that are designed to scale and perform under pressure.</p>
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              {["Over 50+ Projects Delivered", "99.9% Client Satisfaction", "Dedicated Support Team", "Modern Tech Stack"].map((item) => (
                <div key={item} style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                  <CheckCircle size={20} color="var(--brand)" />
                  <span style={{ fontWeight: 500 }}>{item}</span>
                </div>
              ))}
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem" }}>
            {whyChooseUs.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="card-glass"
                style={{ padding: "1.5rem" }}
              >
                <item.Icon size={32} color="var(--brand)" style={{ marginBottom: "1rem" }} />
                <h3 style={{ fontSize: "1rem", fontWeight: 600, marginBottom: "0.5rem" }}>{item.title}</h3>
                <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)" }}>{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. TECH STACK SECTION (Scrolling Marquee) */}
      <section className="section-pad" style={{ overflow: "hidden" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 1.5rem" }}>
          <div style={{ textAlign: "center", marginBottom: "4rem" }}>
            <h2 className="section-title">Our Modern Tech Stack</h2>
            <p className="section-subtitle" style={{ margin: "1rem auto" }}>We use the best tools for the job to ensure performance and maintainability.</p>
          </div>
        </div>

        {/* Marquee Container */}
        <div style={{ position: "relative", width: "100%", overflow: "hidden", padding: "2rem 0" }}>
          <style>{`
            @keyframes marquee-scroll {
              0% { transform: translateX(0); }
              100% { transform: translateX(-50%); }
            }
            .marquee-inner {
              display: flex;
              gap: clamp(2rem, 8vw, 5rem);
              width: max-content;
              align-items: center;
              animation: marquee-scroll 40s linear infinite;
            }
            .marquee-inner:hover {
              animation-play-state: paused;
            }
          `}</style>
          
          {/* Gradient Overlays for smooth edges */}
          <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: "clamp(50px, 20vw, 200px)", background: "linear-gradient(to right, var(--bg), transparent)", zIndex: 2 }} />
          <div style={{ position: "absolute", right: 0, top: 0, bottom: 0, width: "clamp(50px, 20vw, 200px)", background: "linear-gradient(to left, var(--bg), transparent)", zIndex: 2 }} />

          <div className="marquee-inner">
            {/* Quadruple the array for seamless looping on large screens/zoomed out views */}
            {[...toolUsed, ...toolUsed, ...toolUsed, ...toolUsed].map((tool, index) => (
              <div
                key={`${tool.name}-${index}`}
                style={{
                  fontSize: "clamp(2rem, 10vw, 4rem)",
                  color: "var(--text-tertiary)",
                  opacity: 0.5,
                  transition: "all 0.3s ease",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  filter: "grayscale(100%)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.opacity = "1";
                  e.currentTarget.style.filter = "grayscale(0%)";
                  e.currentTarget.style.transform = "scale(1.1)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.opacity = "0.5";
                  e.currentTarget.style.filter = "grayscale(100%)";
                  e.currentTarget.style.transform = "scale(1)";
                }}
              >
                {tool.icon}
              </div>
            ))}
          </div>
        </div>
      </section>


    </div>
  );
};

export default Features;
