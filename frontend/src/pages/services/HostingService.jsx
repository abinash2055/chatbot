import React from "react";
import SolutionPageLayout from "../../components/SolutionPageLayout";
import { Server, Shield, Database, ChevronLeft, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";
import PremiumCard from "../../components/PremiumCard";
import { useNavigate } from "react-router-dom";
import hostingBg from "../../assets/hosting.png";

const HostingService = ({ theme }) => {
  const isDark = theme === "dark";
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = React.useState("Shared Hosting");
  const scrollRef = React.useRef(null);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const cardWidth = 320;
      const gap = 32; // 2rem
      const cardPlusGap = cardWidth + gap;
      const container = scrollRef.current;
      
      // Calculate current slot index
      const currentScroll = container.scrollLeft;
      const currentIndex = Math.round(currentScroll / cardPlusGap);
      
      // Determine target index
      const targetIndex = direction === "left" 
        ? Math.max(0, currentIndex - 1) 
        : currentIndex + 1;
      
      const target = targetIndex * cardPlusGap;
      
      container.scrollTo({
        left: target,
        behavior: "smooth"
      });
    }
  };

  const categories = [
    "Shared Hosting",
    "WordPress",
    "VPS Hosting",
    "E-Commerce",
    "Email Hosting",
    "Domains"
  ];

  const serviceData = {
    "Shared Hosting": {
      description: "Reliable and affordable hosting for personal sites, blogs, portfolios, and small businesses.",
      plans: [
        {
          name: "Starter",
          tagline: "Launch your first websites",
          desc: "Everything you need to get a few websites online — fast, secure, and hassle-free.",
          features: ["3 Websites", "20 GB NVMe SSD Storage", "Unmetered Bandwidth", "5 Email Accounts", "6 MySQL Databases", "Free SSL Certificate", "cPanel Control Panel", "WordPress 1-click Install", "Weekly Backups", "Standard Support"]
        },
        {
          name: "Business",
          tagline: "For growing businesses",
          desc: "More power, more websites, and daily backups — ideal for businesses that can't afford downtime.",
          features: ["10 Websites", "50 GB NVMe SSD Storage", "50 Email Accounts", "Unlimited MySQL Databases", "Free Domain for 1 Year", "Free SSL + Wildcard SSL", "Daily Automated Backups", "Free CDN", "Staging Environment", "Priority Support"],
          popular: true,
          badge: "⚡ Most Popular"
        },
        {
          name: "Pro",
          tagline: "For agencies & power users",
          desc: "More websites, more power, and developer-friendly runtimes. Built for professionals managing multiple clients.",
          features: ["20 Websites", "100 GB NVMe SSD Storage", "Unlimited Bandwidth", "100 Email Accounts", "8 GB RAM", "4 CPU Cores", "Node.js & Python Support", "Daily Automated Backups", "1 Free Domain (.com/.net/.org)", "24/7 Priority Support"]
        },
        {
          name: "Enterprise",
          tagline: "Maximum shared hosting power",
          desc: "Our highest shared hosting tier — dedicated IP, a full CPU/RAM allocation, and room for 100 sites under one account.",
          features: ["100 Websites", "200 GB NVMe SSD Storage", "Unmetered Bandwidth", "300 Email Accounts", "16 GB RAM", "8 CPU Cores", "Dedicated IP Address", "Node.js & Python Support", "Daily Automated Backups", "1 Free Domain (.com/.net/.org)", "24/7 Priority Support"]
        }
      ]
    },
    "WordPress": {
      description: "Servers optimised for WordPress. Pre-installed, auto-updated, and tuned for speed from day one.",
      plans: [
        {
          name: "WP Starter",
          tagline: "Blog or brochure site",
          desc: "A managed WordPress environment for a single site — we help you set it up, you focus on content.",
          features: ["1 WordPress Site", "20 GB NVMe SSD Storage", "Unmetered Bandwidth", "3 Email Accounts", "2 GB RAM", "cPanel Control Panel", "Multiple PHP Versions", "Managed WordPress Setup", "Free SSL Certificate", "Weekly Backups"]
        },
        {
          name: "WP Business",
          tagline: "Business site or portfolio",
          desc: "Pre-installed WordPress with cPanel access, daily backups, and enough headroom for a handful of sites.",
          features: ["5 WordPress Sites", "50 GB NVMe SSD Storage", "Unmetered Bandwidth", "10 Email Accounts", "4 GB RAM", "cPanel Control Panel", "Pre-installed WordPress", "Daily Backups + 1-click Restore", "Free Domain for 1 Year", "Priority Support"],
          popular: true,
          badge: "⚡ Best for WordPress"
        },
        {
          name: "WP Agency",
          tagline: "Manage multiple clients",
          desc: "Unlimited WordPress sites, white-label dashboards, and daily backups. Run a full-service WordPress agency from one account.",
          features: ["Unlimited WordPress Sites", "200 GB NVMe SSD Storage", "Unmetered Bandwidth", "20 Email Accounts", "8 GB RAM", "Daily Backups", "Multisite Management", "White-label Client Dashboards", "Free .com / .net Domain", "Advanced Security Suite"]
        }
      ]
    },
    "VPS Hosting": {
      description: "Full root access, isolated resources, KVM virtualisation. Your server, your rules.",
      plans: [
        {
          name: "VPS Starter",
          tagline: "Dev & test environments",
          desc: "An isolated virtual server for developers — deploy apps, run tests, and experiment without restrictions.",
          features: ["1 vCPU Core", "4 GB RAM", "50 GB NVMe SSD", "2 TB Bandwidth/mo", "1 Dedicated IP", "Full Root Access", "Ubuntu / Debian / CentOS", "KVM Virtualisation"]
        },
        {
          name: "VPS Pro",
          tagline: "Production apps & APIs",
          desc: "More RAM for production workloads — APIs, backend services, Docker containers, and databases.",
          features: ["2 vCPU Cores", "8 GB RAM", "100 GB NVMe SSD", "4 TB Bandwidth/mo", "1 Dedicated IP", "Full Root Access + cPanel", "Docker / Kubernetes Ready", "Daily Snapshots", "DDoS Basic Protection"],
          popular: true,
          badge: "⚡ Best Value"
        },
        {
          name: "VPS Elite",
          tagline: "High-traffic & databases",
          desc: "More cores, more RAM, with advanced firewall and managed setup assistance for demanding workloads.",
          features: ["4 vCPU Cores", "16 GB RAM", "200 GB NVMe SSD", "8 TB Bandwidth/mo", "1 Dedicated IP", "Managed Setup Assistance", "Advanced Firewall", "Advanced DDoS Protection", "Priority SLA Response"]
        },
        {
          name: "VPS Enterprise",
          tagline: "Maximum VPS resources",
          desc: "Our top-tier VPS — built for high-traffic apps, large databases, and teams that need serious headroom.",
          features: ["8 vCPU Cores", "32 GB RAM", "400 GB NVMe SSD", "16 TB Bandwidth/mo", "2 Dedicated IPs", "Managed Setup Assistance", "Advanced Firewall", "Advanced DDoS Protection", "24/7 Monitoring + Alerts", "Priority SLA Response"]
        }
      ]
    },
    "E-Commerce": {
      description: "Pre-configured for WooCommerce and online stores. Speed-optimised, payment-ready, and built to sell.",
      plans: [
        {
          name: "eStore Lite",
          tagline: "Launch your online store",
          desc: "Everything to get your WooCommerce store live — pre-installed, payment-ready, and optimised for product listings.",
          features: ["WooCommerce Pre-installed", "30 GB NVMe SSD Storage", "Unmetered Bandwidth", "Up to 500 Products", "Free SSL (HTTPS)", "Payment Gateway Ready", "Free CDN", "Daily Backups", "10 Email Accounts"]
        },
        {
          name: "eStore Pro",
          tagline: "Scale your sales",
          desc: "Premium WooCommerce plugins, eSewa & Khalti integration support, dedicated IP, and staging — built for serious Nepali e-commerce.",
          features: ["WooCommerce + Premium Plugins", "60 GB NVMe SSD Storage", "Unmetered Bandwidth", "Unlimited Products", "Free Domain for 1 Year", "eSewa / Khalti Integration Support", "Advanced Caching + CDN", "Dedicated IP", "Staging Environment", "Priority Support"],
          popular: true,
          badge: "⚡ Best for Stores"
        },
        {
          name: "eStore Enterprise",
          tagline: "High-volume marketplace",
          desc: "Multi-vendor marketplace ready, VPS-level isolated resources, and a dedicated account manager for your growing platform.",
          features: ["Multi-vendor Marketplace Ready", "4 vCPU / 8 GB RAM", "150 GB NVMe SSD Storage", "Unlimited Products", "Advanced DDoS Protection", "Custom Checkout Flow Support", "Unlimited Email Accounts", "Dedicated Account Manager", "24/7 Emergency Response"]
        }
      ]
    },
    "Email Hosting": {
      description: "Professional @yourdomain email without needing a full hosting plan. Perfect for businesses that just need reliable email.",
      plans: [
        {
          name: "Email Starter",
          tagline: "Solo business or small team",
          desc: "A professional email address under your own domain — with spam filtering, mobile sync, and webmail access.",
          features: ["5 Mailboxes", "10 GB Storage per Mailbox", "Custom Domain Email", "Webmail Access (Roundcube)", "IMAP / POP3 / SMTP", "Spam & Virus Filter", "Mobile Sync (iOS & Android)", "20 Custom Aliases"]
        },
        {
          name: "Email Business",
          tagline: "Teams & growing companies",
          desc: "Multiple mailboxes, shared calendars, email archiving, and advanced spam protection — for teams that run on email.",
          features: ["25 Mailboxes", "25 GB Storage per Mailbox", "Webmail + Desktop Client Support", "Advanced Spam & Phishing Filter", "Shared Calendars & Contacts", "Mobile Sync (iOS & Android)", "Email Archiving", "Custom Aliases + Catch-all"],
          popular: true,
          badge: "⚡ Best Value"
        },
        {
          name: "Email Enterprise",
          tagline: "Large teams & organisations",
          desc: "High-volume mailboxes, DKIM/DMARC/SPF setup, dedicated mail server IP, and long-term email archiving.",
          features: ["Unlimited Mailboxes", "50 GB Storage per Mailbox", "Full Admin Control Panel", "DKIM / DMARC / SPF Setup", "Long-term Email Archiving", "Priority Deliverability Support", "Dedicated Mail Server IP", "24/7 Priority Support"]
        }
      ]
    },
    "Domains": {
      description: "Search, register, and manage your domain from one dashboard. Nepal's most common extensions — and beyond.",
      extensions: [
        { ext: ".com", use: "Any business" },
        { ext: ".com.np", use: "Nepali businesses" },
        { ext: ".org.np", use: "NGOs & nonprofits" },
        { ext: ".net", use: "Tech networks" },
        { ext: ".org", use: "Organisations" },
        { ext: ".io", use: "Tech startups" },
        { ext: ".app", use: "Mobile & web apps" },
        { ext: ".dev", use: "Developers" }
      ],
      features: [
        { title: "Free Privacy Protection", desc: "All domains include WHOIS privacy free — your personal details stay hidden." },
        { title: "Easy Transfers", desc: "Transfer your domain to ASI Tech in minutes. We handle the process." },
        { title: "Full DNS Management", desc: "Complete DNS control: A, CNAME, MX, TXT records and more." },
        { title: "Expiry Reminders", desc: "We notify you 60, 30, and 7 days before expiry." }
      ]
    }
  };

  return (
    <SolutionPageLayout
      label="Infrastructure"
      headline="Next-Generation Cloud Web Hosting"
      description="Deploy on our high-performance infrastructure managed by experts. From single sites to global clusters."
      layoutVariant="split"
      showHeroCTA={false}
      visualElement={false}
      theme={theme}
      heroMinHeight="90vh"
      bgImage={hostingBg}
      highlights={[]}
    >
      <div style={{ marginTop: "2rem" }}>
        {/* Dynamic Services Section */}
        <section style={{ marginBottom: "8rem" }}>
          <div style={{ textAlign: "center", marginBottom: "4rem" }}>
            <h2 style={{ fontSize: "2.5rem", fontWeight: 900, marginBottom: "1.5rem" }}>
              Explore <span style={{ color: "var(--brand)" }}>Hosting Solutions</span>
            </h2>

            {/* Category Tabs */}
            <div style={{
              display: "flex",
              justifyContent: "center",
              flexWrap: "wrap",
              gap: "0.75rem",
              marginBottom: "3rem",
              background: isDark ? "rgba(255,255,255,0.03)" : "rgba(0,0,0,0.03)",
              padding: "0.5rem",
              borderRadius: "100px",
              width: "fit-content",
              margin: "0 auto 3rem"
            }}>
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveTab(cat)}
                  style={{
                    padding: "0.8rem 1.5rem",
                    borderRadius: "100px",
                    border: "none",
                    background: activeTab === cat ? "var(--brand)" : "transparent",
                    color: activeTab === cat ? "#fff" : "var(--text-secondary)",
                    fontWeight: 700,
                    fontSize: "0.95rem",
                    cursor: "pointer",
                    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                    boxShadow: activeTab === cat ? "0 10px 20px rgba(28, 116, 187, 0.2)" : "none"
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>

            <motion.p
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              style={{
                maxWidth: "700px",
                margin: "0 auto",
                fontSize: "1.1rem",
                color: "var(--text-secondary)",
                lineHeight: 1.6
              }}
            >
              {serviceData[activeTab].description}
            </motion.p>
          </div>

          <motion.div
            key={activeTab + "content"}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
          >
            {activeTab === "Domains" ? (
              <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
                {/* Domain Search Mockup */}
                <div style={{
                  background: isDark ? "rgba(255,255,255,0.02)" : "var(--bg-card)",
                  border: "1px solid var(--border-subtle)",
                  borderRadius: "30px",
                  padding: "3rem",
                  textAlign: "center",
                  marginBottom: "4rem",
                  boxShadow: "var(--shadow-sm)"
                }}>
                  <h3 style={{ fontSize: "1.75rem", fontWeight: 800, marginBottom: "1.5rem" }}>Find your perfect domain</h3>
                  <div style={{
                    display: "flex",
                    gap: "1rem",
                    maxWidth: "600px",
                    margin: "0 auto"
                  }}>
                    <input
                      placeholder="mybusiness.com.np"
                      style={{
                        flex: 1,
                        padding: "1rem 1.5rem",
                        borderRadius: "12px",
                        border: "1px solid var(--border-subtle)",
                        background: "var(--bg)",
                        color: "var(--text-primary)",
                        fontSize: "1.1rem"
                      }}
                    />
                    <button className="btn-primary" style={{ padding: "0 2rem", borderRadius: "12px", fontWeight: 800 }}>Search</button>
                  </div>
                </div>

                {/* Extensions Grid */}
                <div style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                  gap: "1.5rem",
                  marginBottom: "4rem"
                }}>
                  {serviceData.Domains.extensions.map((ext, idx) => (
                    <div key={idx} style={{
                      padding: "1.5rem",
                      background: isDark ? "rgba(255,255,255,0.02)" : "var(--bg-card)",
                      border: "1px solid var(--border-subtle)",
                      borderRadius: "20px",
                      textAlign: "center"
                    }}>
                      <div style={{ fontSize: "1.5rem", fontWeight: 900, color: "var(--brand)", marginBottom: "0.5rem" }}>{ext.ext}</div>
                      <div style={{ fontSize: "0.85rem", color: "var(--text-tertiary)", textTransform: "uppercase", fontWeight: 700 }}>{ext.use}</div>
                    </div>
                  ))}
                </div>

                {/* Domain Features */}
                <div style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
                  gap: "2rem"
                }}>
                  {serviceData.Domains.features.map((feat, idx) => (
                    <PremiumCard key={idx} style={{ padding: "2rem" }}>
                      <h4 style={{ fontWeight: 800, marginBottom: "1rem", color: "var(--text-primary)" }}>{feat.title}</h4>
                      <p style={{ fontSize: "0.9rem", color: "var(--text-secondary)", lineHeight: 1.6 }}>{feat.desc}</p>
                    </PremiumCard>
                  ))}
                </div>
              </div>
            ) : (
              <div style={{ position: "relative", margin: "0 auto", maxWidth: "1024px" }}>
                {/* Scroll Buttons */}
                <button
                  onClick={() => scroll("left")}
                  style={{
                    position: "absolute",
                    left: "-3rem",
                    top: "50%",
                    transform: "translateY(-50%)",
                    zIndex: 20,
                    width: "48px",
                    height: "48px",
                    borderRadius: "50%",
                    background: isDark ? "rgba(30, 41, 59, 0.8)" : "rgba(255, 255, 255, 0.9)",
                    border: "1px solid var(--border-subtle)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "var(--brand)",
                    cursor: "pointer",
                    boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
                    backdropFilter: "blur(8px)",
                    transition: "all 0.3s ease"
                  }}
                  className="hover:scale-110 hover:bg-white dark:hover:bg-slate-800 hidden md:flex"
                  aria-label="Scroll Left"
                >
                  <ChevronLeft size={24} />
                </button>

                <button
                  onClick={() => scroll("right")}
                  style={{
                    position: "absolute",
                    right: "-3rem",
                    top: "50%",
                    transform: "translateY(-50%)",
                    zIndex: 20,
                    width: "48px",
                    height: "48px",
                    borderRadius: "50%",
                    background: isDark ? "rgba(30, 41, 59, 0.8)" : "rgba(255, 255, 255, 0.9)",
                    border: "1px solid var(--border-subtle)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "var(--brand)",
                    cursor: "pointer",
                    boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
                    backdropFilter: "blur(8px)",
                    transition: "all 0.3s ease"
                  }}
                  className="hover:scale-110 hover:bg-white dark:hover:bg-slate-800 hidden md:flex"
                  aria-label="Scroll Right"
                >
                  <ChevronRight size={24} />
                </button>

                <div style={{ overflow: "hidden", borderRadius: "20px" }}>
                  <div
                    ref={scrollRef}
                    className="hide-scrollbar"
                    style={{
                      display: "flex",
                      overflowX: "auto",
                      gap: "2rem",
                      paddingBottom: "1.5rem",
                      paddingTop: "1rem",
                      scrollSnapType: "x mandatory",
                      WebkitOverflowScrolling: "touch",
                      scrollBehavior: "smooth"
                    }}>
                  {serviceData[activeTab].plans.map((plan, idx) => {
                    const planColors = ["#94a3b8", "var(--brand)", "#10b981", "#8b5cf6"];
                    const accentColor = planColors[idx % planColors.length];

                    return (
                      <PremiumCard
                        key={idx}
                        style={{
                          padding: "2rem 1.5rem",
                          display: "flex",
                          flexDirection: "column",
                          height: "auto",
                          minHeight: "500px",
                          flex: "0 0 320px",
                          scrollSnapAlign: "start",
                          border: plan.popular ? `2px solid ${accentColor}` : "1px solid var(--border-subtle)",
                          background: isDark ? "#0f172a" : "#fff",
                          position: "relative",
                          overflow: "visible"
                        }}
                      >
                        <div style={{ width: "30px", height: "3px", background: accentColor, borderRadius: "2px", marginBottom: "1.5rem" }} />

                        {plan.popular && (
                          <div style={{
                            position: "absolute",
                            top: "-12px",
                            left: "50%",
                            transform: "translateX(-50%)",
                            background: `linear-gradient(135deg, ${accentColor}, #2563eb)`,
                            color: "#fff",
                            padding: "0.3rem 1rem",
                            borderRadius: "100px",
                            fontSize: "0.65rem",
                            fontWeight: 900,
                            letterSpacing: "0.08em",
                            boxShadow: `0 8px 20px ${accentColor}40`,
                            zIndex: 20,
                            display: "flex",
                            alignItems: "center",
                            gap: "0.4rem",
                            whiteSpace: "nowrap",
                            textTransform: "uppercase"
                          }}>
                            <span role="img" aria-label="bolt" style={{ fontSize: "0.8rem" }}>⚡</span>
                            {plan.badge.replace("⚡ ", "")}
                          </div>
                        )}

                        <div style={{ marginBottom: "1.75rem" }}>
                          <span style={{ fontSize: "0.7rem", fontWeight: 800, color: isDark ? "#94a3b8" : "#64748b", textTransform: "uppercase", letterSpacing: "0.08em", display: "block", marginBottom: "0.5rem" }}>{plan.name}</span>
                          <h2 style={{ fontSize: "1.45rem", fontWeight: 900, marginBottom: "0.75rem", color: isDark ? "#f8fafc" : "#1e293b", lineHeight: 1.2 }}>{plan.tagline}</h2>
                          <p style={{ fontSize: "0.875rem", color: isDark ? "#94a3b8" : "#64748b", lineHeight: 1.5 }}>{plan.desc}</p>
                        </div>

                        <div style={{ borderTop: `1px solid ${isDark ? "#1e293b" : "#e2e8f0"}`, paddingTop: "1.25rem", flex: 1 }}>
                          <div style={{ fontSize: "0.65rem", fontWeight: 800, color: isDark ? "#64748b" : "#94a3b8", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "1.25rem" }}>
                            {idx === 0 ? "INCLUDES" : `EVERYTHING IN ${serviceData[activeTab].plans[idx - 1].name}, PLUS`}
                          </div>
                          <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.8rem" }}>
                            {plan.features.map((feat, fIdx) => {
                              const parts = feat.split(/(\d+\s*\w+)/);
                              return (
                                <li key={fIdx} style={{ display: "flex", alignItems: "flex-start", gap: "0.6rem", fontSize: "0.875rem", color: isDark ? "#cbd5e1" : "#475569" }}>
                                  <span style={{ color: "#10b981", fontWeight: 900, fontSize: "1rem" }}>✓</span>
                                  <span>
                                    {parts.map((p, pIdx) => {
                                      const isHilite = /\d+/.test(p);
                                      return <span key={pIdx} style={{ fontWeight: isHilite ? 800 : 400, color: isHilite && isDark ? "#f8fafc" : "inherit" }}>{p}</span>;
                                    })}
                                  </span>
                                </li>
                              );
                            })}
                          </ul>
                        </div>
                      </PremiumCard>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
          </motion.div>
        </section>

        {/* Quote & Guarantee Section */}
        <div style={{ textAlign: "center", marginTop: "3rem", marginBottom: "6rem" }}>
          <button className="btn-primary" onClick={() => navigate("/contact")} style={{ padding: "1rem 2.5rem", borderRadius: "100px", fontSize: "1.1rem", fontWeight: 800, marginBottom: "2rem" }}>
            Get a Quote →
          </button>
          <p style={{ color: "var(--text-tertiary)", fontSize: "0.95rem", maxWidth: "800px", margin: "0 auto", lineHeight: 1.6 }}>
            All plans include 30-day money-back guarantee · Free website migration · Contact us for custom requirements
          </p>
        </div>
        {/* FAQ Section */}
        <section style={{ maxWidth: "900px", margin: "5rem auto 0" }}>
          <div style={{ textAlign: "center", marginBottom: "4rem" }}>
            <h2 style={{ fontSize: "2.5rem", fontWeight: 900 }}>Frequently Asked <span style={{ color: "var(--brand)" }}>Questions</span></h2>
            <p style={{ color: "var(--text-secondary)", marginTop: "1rem" }}>Everything you need to know about our hosting infrastructure and services.</p>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            {[
              {
                q: "Can I upgrade my hosting plan as my business grows?",
                a: "Absolutely. You can upgrade or downgrade your plan at any time through your dashboard. The transition is seamless with zero downtime, and any remaining balance is automatically pro-rated."
              },
              {
                q: "Do you provide free website migration?",
                a: "Yes! Our technical team handles the entire migration process from your old host to ASI Tech. We ensure all files, databases, and emails are transferred securely without any data loss."
              },
              {
                q: "What makes NVMe storage better than standard SSDs?",
                a: "NVMe (Non-Volatile Memory express) is the next generation of storage technology. It offers up to 10x faster read/write speeds than standard SSDs, resulting in significantly faster page load times for your visitors."
              },
              {
                q: "Is SSL included with all hosting plans?",
                a: "Yes, every domain and subdomain hosted on our platform receives a free, auto-renewing Let's Encrypt SSL certificate. Secure your site with HTTPS in just one click."
              },
              {
                q: "Do you offer local support in Nepal?",
                a: "Yes, we are a Nepal-based team. We provide 24/7 technical support via phone, WhatsApp, and live chat. Unlike global providers, we understand the local infrastructure and payment gateways like eSewa and Khalti."
              },
              {
                q: "How does the 30-day money-back guarantee work?",
                a: "If you're not 100% satisfied with our service, you can request a full refund within the first 30 days of your purchase. No hidden conditions, no stress."
              }
            ].map((faq, idx) => {
              const [isOpen, setIsOpen] = React.useState(idx === 0);
              return (
                <div
                  key={idx}
                  style={{
                    border: `1px solid ${isDark ? "#1e293b" : "#e2e8f0"}`,
                    borderRadius: "16px",
                    overflow: "hidden",
                    background: isDark ? "rgba(255,255,255,0.02)" : "#fff"
                  }}
                >
                  <button
                    onClick={() => setIsOpen(!isOpen)}
                    style={{
                      width: "100%",
                      padding: "1.5rem 2rem",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                      textAlign: "left",
                      color: isDark ? "#f8fafc" : "#1e293b",
                      fontSize: "1.1rem",
                      fontWeight: 700
                    }}
                  >
                    {faq.q}
                    <motion.span
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      style={{ fontSize: "1.5rem", color: "var(--brand)" }}
                    >
                      ▾
                    </motion.span>
                  </button>
                  <motion.div
                    initial={false}
                    animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    style={{ overflow: "hidden" }}
                  >
                    <div style={{
                      padding: "0 2rem 2rem",
                      color: isDark ? "#94a3b8" : "#64748b",
                      lineHeight: 1.7,
                      fontSize: "1rem"
                    }}>
                      {faq.a}
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </SolutionPageLayout>
  );
};

export default HostingService;
