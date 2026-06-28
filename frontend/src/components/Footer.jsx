import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import logo from "../assets/logo.png";
import OptimizedImage from "./OptimizedImage";
import {
  FiFacebook,
  FiInstagram,
  FiLinkedin,
  FiMail,
  FiMapPin,
  FiPhone,
} from "react-icons/fi";

const navLinks = ["Home", "About", "Services", "Tools", "Contact"];
const services = [
  { label: "Web Development", path: "/services/web-dev" },
  { label: "AI Integration", path: "/ai/agentic-ai" },
  { label: "Cloud Solutions", path: "/services/hosting" },
  { label: "Data Analytics", path: "/ai/rag-charts" },
  { label: "Security Engineering", path: "/services/hosting" },
];

const Footer = ({ theme }) => {
  const year = new Date().getFullYear();

  return (
    <footer
      style={{
        background: "var(--bg)",
        borderTop: "1px solid var(--border)",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "clamp(3rem, 10vw, 5rem) 1.5rem 0",
        }}
      >

        {/* Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "2fr 1fr 1fr 1.5fr",
            gap: "3rem",
            marginBottom: "3.5rem",
          }}
          className="footer-grid"
        >
          {/* Brand */}
          <div>
            <Link
              to="/"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.625rem",
                textDecoration: "none",
                marginBottom: "1.25rem",
              }}
            >
              <OptimizedImage
                src={logo}
                alt="AsiTech"
                width="48px"
                height="48px"
                borderRadius="8px"
                style={{
                  filter: theme === "dark"
                    ? "drop-shadow(1px 0 0 rgba(255, 255, 255, 0.9)) drop-shadow(-1px 0 0 rgba(255, 255, 255, 0.9)) drop-shadow(0 1px 0 rgba(255, 255, 255, 0.9)) drop-shadow(0 -1px 0 rgba(255, 255, 255, 0.9))"
                    : "none",
                  transform: "translateY(-3.5px)",
                  background: "none"
                }}
              />
              <span
                style={{
                  fontSize: "1rem",
                  fontWeight: 600,
                  color: "var(--text-primary)",
                  fontFamily: "var(--font-heading)",
                  letterSpacing: "-0.02em",
                }}
              >
                ASI<span style={{ color: "var(--brand)" }}>TECH</span>
              </span>
            </Link>
            <p
              className="footer-brand-desc"
              style={{
                fontSize: "0.875rem",
                lineHeight: 1.75,
                color: "var(--text-secondary)",
                marginBottom: "1.5rem",
                maxWidth: "280px",
              }}
            >
              ASI Tech is a technology solutions company specializing in software development, cloud infrastructure, AI, and business automation. We help organizations accelerate digital transformation through innovative and secure technology solutions.
            </p>
            <div style={{ display: "flex", gap: "0.75rem" }}>
              {[
                { href: "https://www.linkedin.com/company/technology-asi/  ", Icon: FiLinkedin },


                {
                  href: "https://www.facebook.com/profile.php?id=61585470568856",
                  Icon: FiFacebook,
                },
                {
                  href: "https://www.instagram.com/asitech.official/",
                  Icon: FiInstagram,
                },
              ].map(({ href, Icon }, i) => (
                <a
                  key={i}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    width: "34px",
                    height: "34px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    background: "var(--bg-card-alt)",
                    border: "1px solid var(--border)",
                    borderRadius: "8px",
                    color: "var(--text-secondary)",
                    textDecoration: "none",
                    transition: "all 0.2s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = "var(--brand)";
                    e.currentTarget.style.color = "var(--brand)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "var(--border)";
                    e.currentTarget.style.color = "var(--text-secondary)";
                  }}
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4
              style={{
                fontSize: "0.8125rem",
                fontWeight: 600,
                letterSpacing: "0.07em",
                textTransform: "uppercase",
                color: "var(--text-primary)",
                marginBottom: "1.25rem",
                fontFamily: "var(--font-heading)",
              }}
            >
              Quick Links
            </h4>
            <ul
              style={{
                listStyle: "none",
                margin: 0,
                padding: 0,
                display: "flex",
                flexDirection: "column",
                gap: "0.75rem",
              }}
            >
              {navLinks.map((item) => (
                <li key={item}>
                  <Link
                    to={item === "Home" ? "/" : `/${item.toLowerCase()}`}
                    style={{
                      fontSize: "0.875rem",
                      color: "var(--text-secondary)",
                      textDecoration: "none",
                      transition: "color 0.2s ease",
                    }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.color = "var(--brand)")
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.color = "var(--text-secondary)")
                    }
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="footer-services-col">
            <h4
              style={{
                fontSize: "0.8125rem",
                fontWeight: 600,
                letterSpacing: "0.07em",
                textTransform: "uppercase",
                color: "var(--text-primary)",
                marginBottom: "1.25rem",
                fontFamily: "var(--font-heading)",
              }}
            >
              Services
            </h4>
            <ul
              style={{
                listStyle: "none",
                margin: 0,
                padding: 0,
                display: "flex",
                flexDirection: "column",
                gap: "0.75rem",
              }}
            >
              {services.map((s) => (
                <li key={s.label}>
                  <Link
                    to={s.path}
                    style={{
                      fontSize: "0.875rem",
                      color: "var(--text-secondary)",
                      textDecoration: "none",
                      transition: "color 0.2s ease",
                    }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.color = "var(--brand)")
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.color = "var(--text-secondary)")
                    }
                  >
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4
              style={{
                fontSize: "0.8125rem",
                fontWeight: 600,
                letterSpacing: "0.07em",
                textTransform: "uppercase",
                color: "var(--text-primary)",
                marginBottom: "1.25rem",
                fontFamily: "var(--font-heading)",
              }}
            >
              Contact
            </h4>
            <ul
              style={{
                listStyle: "none",
                margin: 0,
                padding: 0,
                display: "flex",
                flexDirection: "column",
                gap: "1rem",
              }}
            >
              {[
                {
                  Icon: FiMail,
                  label: "asitech.research@gmail.com",
                  href: "mailto:asi.research@gmail.com",
                },
                {
                  Icon: FiPhone,
                  label: "+977 9768552107",
                  href: "tel:+9779768552107",
                },
                {
                  Icon: FiMapPin,
                  label: "Bagdol, Lalitpur, Nepal",
                  href: "https://www.google.com/maps?q=Bagdol+Lalitpur+Nepal",
                },
              ].map(({ Icon, label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: "0.625rem",
                      fontSize: "0.875rem",
                      color: "var(--text-secondary)",
                      textDecoration: "none",
                      transition: "color 0.2s ease",
                    }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.color = "var(--brand)")
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.color = "var(--text-secondary)")
                    }
                  >
                    <Icon
                      size={14}
                      style={{
                        marginTop: "2px",
                        flexShrink: 0,
                        color: "var(--brand)",
                      }}
                    />
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          style={{
            borderTop: "1px solid var(--border)",
            padding: "1.5rem 0",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "0.75rem",
          }}
        >
          <span
            style={{ fontSize: "0.8125rem", color: "var(--text-tertiary)" }}
          >
            © {year} AsiTech. All rights reserved.
          </span>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .footer-grid {
            grid-template-columns: 1fr 1fr !important;
          }
        }
        @media (max-width: 540px) {
          .footer-grid {
            grid-template-columns: 1fr !important;
            gap: 2rem !important;
          }
          .footer-brand-desc, .footer-services-col {
            display: none !important;
          }
        }
      `}</style>
    </footer>
  );
};

export default Footer;
