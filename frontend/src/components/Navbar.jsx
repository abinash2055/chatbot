import { AnimatePresence, motion } from "framer-motion";
import { Menu, Moon, Sun, X, ChevronDown } from "lucide-react";
import { useEffect, useState, useCallback } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import logo from "../assets/logo.png";
import OptimizedImage from "./OptimizedImage";

const navConfig = [
  { title: "Home", path: "/" },
  { title: "About", path: "/about" },
  { title: "Services", path: "/services" },
  {
    title: "Solutions",
    isMega: true,
    dropdown: [
      {
        section: "Services",
        items: [
          { label: "Hosting Service", path: "/services/hosting" },
          { label: "Web App Development", path: "/services/web-dev" },
          { label: "Mobile App Development", path: "/services/mobile-dev" },
          { label: "WordPress Development", path: "/services/wordpress" },
          { label: "Dynamic Website", path: "/services/dynamic-site" },
        ]
      },
      {
        section: "AI Solutions",
        items: [
          { label: "POS System", path: "/ai/pos-system" },
          { label: "RAG Charts", path: "/ai/rag-charts" },
          { label: "Agentic AI", path: "/ai/agentic-ai" },
          { label: "Chatbot", path: "/ai/chatbot" },
          { label: "Gen AI", path: "/ai/gen-ai" },
        ]
      },
      {
        section: "Others",
        items: [
          { label: "LLM", path: "/llm" },
          { label: "RAG", path: "/rag" },
        ]
      }
    ],
  },
  { title: "Tools", path: "/tools" },
  { title: "Contact", path: "/contact" },
];

const Navbar = ({ theme, toggleTheme }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [mobileExpanded, setMobileExpanded] = useState({});
  const [isMobile, setIsMobile] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const check = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    check();
    window.addEventListener('resize', check);
    window.addEventListener('orientationchange', check);
    return () => {
      window.removeEventListener('resize', check);
      window.removeEventListener('orientationchange', check);
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = useCallback((path) => {
    setIsOpen(false);
    setActiveDropdown(null);
    navigate(path);
  }, [navigate]);

  const toggleMobileSection = (title) => {
    setMobileExpanded(prev => ({ ...prev, [title]: !prev[title] }));
  };

  return (
    <>
      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          zIndex: 99998,
          background: scrolled ? (theme === "dark" ? "rgba(10, 15, 30, 0.7)" : "rgba(255, 255, 255, 0.75)") : "transparent",
          backdropFilter: scrolled ? "blur(16px) saturate(1.8)" : "none",
          WebkitBackdropFilter: scrolled ? "blur(16px) saturate(1.8)" : "none",
          borderBottom: scrolled
            ? (theme === "dark" ? "1px solid rgba(255, 255, 255, 0.08)" : "1px solid rgba(0, 0, 0, 0.05)")
            : "1px solid transparent",
          boxShadow: scrolled ? "0 4px 30px rgba(0, 0, 0, 0.1)" : "none",
          transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
        }}
      >
        <div style={{ maxWidth: "1300px", margin: "0 auto", padding: "0 2rem" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: "80px" }}>

            {/* Logo */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleNavClick("/")}
              style={{ display: "flex", alignItems: "center", gap: "0.75rem", background: "none", border: "none", cursor: "pointer", padding: 0 }}
            >
              <OptimizedImage
                src={logo}
                alt="AsiTech"
                width="60px"
                height="60px"
                borderRadius="8px"
                style={{
                  filter: theme === "dark"
                    ? "drop-shadow(1px 0 0 rgba(255, 255, 255, 0.9)) drop-shadow(-1px 0 0 rgba(255, 255, 255, 0.9)) drop-shadow(0 1px 0 rgba(255, 255, 255, 0.9)) drop-shadow(0 -1px 0 rgba(255, 255, 255, 0.9))"
                    : "none",
                  transform: "translateY(-3.5px)",
                  background: "none"
                }}
              />
              <span style={{ fontSize: "1.6rem", fontWeight: 700, color: theme === "light" ? "#000" : "var(--text-primary)", letterSpacing: "-0.02em", fontFamily: "var(--font-heading)" }}>
                {/* <span style={{ color: "var(--brand)" }}>TECH</span> */}
              </span>
            </motion.button>

            {/* Desktop Nav */}
            {!isMobile && <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
              {navConfig.map((item) => (
                <div
                  key={item.title}
                  onMouseEnter={() => item.dropdown && setActiveDropdown(item.title)}
                  onMouseLeave={() => item.dropdown && setActiveDropdown(null)}
                  style={{ position: "relative" }}
                >
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    onClick={() => {
                      if (item.dropdown) {
                        // Toggle on click (works for touch devices)
                        setActiveDropdown(prev => prev === item.title ? null : item.title);
                      } else {
                        handleNavClick(item.path);
                      }
                    }}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "4px",
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                      padding: "0.75rem 1rem",
                      fontSize: "0.9375rem",
                      fontWeight: 500,
                      color: (item.path && location.pathname === item.path) ||
                        (item.dropdown && item.dropdown.some(sec => sec.items.some(sub => location.pathname === sub.path)))
                        ? "var(--brand)"
                        : "var(--text-primary)",
                      transition: "color 0.3s ease",
                    }}
                  >
                    {item.title}
                    {item.dropdown && (
                      <ChevronDown
                        size={14}
                        style={{
                          transform: activeDropdown === item.title ? "rotate(180deg)" : "none",
                          transition: "transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                          opacity: 0.7
                        }}
                      />
                    )}
                  </motion.button>

                  {/* Desktop Dropdown */}
                  <AnimatePresence>
                    {item.dropdown && activeDropdown === item.title && (
                      <motion.div
                        initial={{ opacity: 0, y: 15, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 15, scale: 0.95 }}
                        transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
                        style={{
                          position: item.isMega ? "fixed" : "absolute",
                          top: item.isMega ? "80px" : "100%",
                          left: "50%",
                          transform: "translateX(-50%)",
                          paddingTop: item.isMega ? "0" : "12px",
                          zIndex: 100,
                          width: item.isMega ? "auto" : "max-content"
                        }}
                      >
                        <div
                          style={{
                            minWidth: item.isMega ? "600px" : "260px",
                            maxWidth: "calc(100vw - 40px)",
                            background: theme === "dark" ? "rgba(15, 23, 42, 0.85)" : "rgba(255, 255, 255, 0.9)",
                            backdropFilter: "blur(20px) saturate(1.8)",
                            WebkitBackdropFilter: "blur(20px) saturate(1.8)",
                            borderRadius: "16px",
                            padding: "1.5rem",
                            border: theme === "dark" ? "1px solid rgba(255, 255, 255, 0.1)" : "1px solid rgba(0, 0, 0, 0.05)",
                            boxShadow: "0 10px 40px rgba(0,0,0,0.2), inset 0 0 0 1px rgba(255,255,255,0.05)",
                            display: "flex",
                            gap: "2rem",
                            justifyContent: "center",
                            position: "relative",
                            overflow: "hidden"
                          }}
                        >
                          {item.dropdown.map((section) => (
                            <div key={section.section} style={{ flex: "1 1 0", minWidth: "160px" }}>
                              <h4 style={{
                                fontSize: "0.75rem",
                                fontWeight: 700,
                                textTransform: "uppercase",
                                letterSpacing: "0.1em",
                                color: "var(--brand)",
                                marginBottom: "0.75rem",
                                paddingLeft: "0.5rem"
                              }}>
                                {section.section}
                              </h4>
                              {section.items.map((sub) => (
                                <button
                                  key={sub.path}
                                  onClick={() => handleNavClick(sub.path)}
                                  className="dropdown-item"
                                  style={{
                                    display: "block",
                                    width: "100%",
                                    textAlign: "left",
                                    padding: "0.6rem 0.5rem",
                                    background: "none",
                                    border: "none",
                                    borderRadius: "8px",
                                    fontSize: "0.875rem",
                                    fontWeight: 500,
                                    color: location.pathname === sub.path ? "var(--brand)" : "var(--text-secondary)",
                                    cursor: "pointer",
                                    transition: "all 0.2s ease",
                                  }}
                                >
                                  {sub.label}
                                </button>
                              ))}
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}

              <div style={{ width: "1px", height: "20px", background: "var(--border)", margin: "0 0.5rem", opacity: 0.5 }} />

              <motion.button
                whileHover={{ scale: 1.1, rotate: 15 }}
                whileTap={{ scale: 0.9 }}
                onClick={toggleTheme}
                style={{ background: "none", border: "none", cursor: "pointer", color: "var(--text-secondary)", padding: "10px" }}
              >
                {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
              </motion.button>
            </div>}

            {/* Mobile Toggle */}
            {isMobile && <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <button onClick={toggleTheme} style={{ background: "none", border: "none", color: "var(--text-secondary)", padding: "8px" }}>
                {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
              </button>
              <button onClick={() => setIsOpen(!isOpen)} style={{ background: "none", border: "none", color: "var(--text-primary)", padding: "8px" }}>
                {isOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>}
          </div>
        </div>
      </nav>

      {/* Mobile Menu Backdrop */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            style={{
              position: "fixed",
              inset: 0,
              background: "rgba(0, 0, 0, 0.4)",
              backdropFilter: "blur(8px)",
              zIndex: 99998,
            }}
          />
        )}
      </AnimatePresence>

      {/* Mobile Menu Side Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            style={{
              position: "fixed",
              top: 0,
              right: 0,
              bottom: 0,
              width: "100%",
              maxWidth: "320px",
              background: theme === "dark" 
                ? "linear-gradient(135deg, rgba(15, 23, 42, 0.9) 0%, rgba(10, 15, 30, 0.95) 100%)" 
                : "linear-gradient(135deg, rgba(255, 255, 255, 0.8) 0%, rgba(255, 255, 255, 0.95) 100%)",
              backdropFilter: "blur(20px) saturate(1.8)",
              WebkitBackdropFilter: "blur(20px) saturate(1.8)",
              zIndex: 99999,
              padding: "90px 1.5rem 2rem",
              boxShadow: theme === "dark" 
                ? "-10px 0 40px rgba(0,0,0,0.5), inset 1px 0 0 rgba(255,255,255,0.1)" 
                : "-10px 0 40px rgba(0,0,0,0.1), inset 1px 0 0 rgba(255,255,255,0.4)",
              overflowY: "auto",
              borderLeft: theme === "dark" ? "1px solid rgba(255,255,255,0.08)" : "1px solid rgba(255,255,255,0.3)",
            }}
          >
            <div style={{ position: "absolute", top: "20px", right: "20px" }}>
              <button
                onClick={() => setIsOpen(false)}
                style={{
                  background: "none",
                  border: "none",
                  color: "var(--text-primary)",
                  cursor: "pointer",
                  padding: "8px"
                }}
              >
                <X size={28} />
              </button>
            </div>

            {navConfig.map((item) => (
              <div key={item.title} style={{ marginBottom: "0.5rem" }}>
                {item.dropdown ? (
                  <>
                    <button
                      onClick={() => toggleMobileSection(item.title)}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        width: "100%",
                        padding: "1rem 0",
                        background: "none",
                        border: "none",
                        fontSize: "1.1rem",
                        fontWeight: 600,
                        color: "var(--text-primary)",
                      }}
                    >
                      {item.title}
                      <ChevronDown size={18} style={{ transform: mobileExpanded[item.title] ? "rotate(180deg)" : "none", transition: "transform 0.3s" }} />
                    </button>
                    <AnimatePresence>
                      {mobileExpanded[item.title] && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          style={{ overflow: "hidden", paddingLeft: "1rem" }}
                        >
                          {item.dropdown.map((section) => (
                            <div key={section.section} style={{ marginBottom: "1rem" }}>
                              <div style={{
                                fontSize: "0.7rem",
                                fontWeight: 700,
                                color: "var(--brand)",
                                textTransform: "uppercase",
                                marginBottom: "0.5rem",
                                opacity: 0.8
                              }}>
                                {section.section}
                              </div>
                              {section.items.map((sub) => (
                                <motion.button
                                  key={sub.path}
                                  whileTap={{ scale: 0.98, x: 4 }}
                                  onClick={() => handleNavClick(sub.path)}
                                  style={{
                                    display: "block",
                                    width: "100%",
                                    textAlign: "left",
                                    padding: "0.75rem 0.75rem",
                                    margin: "0 -0.75rem",
                                    background: "none",
                                    border: "none",
                                    borderRadius: "8px",
                                    fontSize: "0.95rem",
                                    color: location.pathname === sub.path ? "var(--brand)" : "var(--text-secondary)",
                                    transition: "all 0.2s ease",
                                  }}
                                  className="mobile-nav-item"
                                >
                                  {sub.label}
                                </motion.button>
                              ))}
                            </div>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </>
                ) : (
                  <motion.button
                    whileTap={{ scale: 0.98, x: 4 }}
                    onClick={() => handleNavClick(item.path)}
                    style={{
                      display: "block",
                      width: "100%",
                      textAlign: "left",
                      padding: "1rem 1rem",
                      margin: "0 -1rem",
                      background: "none",
                      border: "none",
                      borderRadius: "8px",
                      fontSize: "1.1rem",
                      fontWeight: 600,
                      color: location.pathname === item.path ? "var(--brand)" : "var(--text-primary)",
                      transition: "all 0.2s ease",
                    }}
                    className="mobile-nav-item"
                  >
                    {item.title}
                  </motion.button>
                )}
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        
        .dropdown-item:hover {
          background: ${theme === "dark" ? "rgba(255, 255, 255, 0.06)" : "rgba(0, 0, 0, 0.04)"} !important;
          color: var(--brand) !important;
          padding-left: 1.5rem !important;
          box-shadow: inset 0 0 20px rgba(59, 130, 246, 0.05);
        }
        .mobile-nav-item:active, .mobile-nav-item:hover {
          background: ${theme === "dark" ? "rgba(255, 255, 255, 0.08)" : "rgba(0, 0, 0, 0.05)"} !important;
          color: var(--brand) !important;
          padding-left: 1.5rem !important;
          box-shadow: ${theme === "dark" ? "inset 0 0 10px rgba(59, 130, 246, 0.1)" : "inset 0 0 10px rgba(0,0,0,0.02)"};
        }
      `}</style>
    </>
  );
};

export default Navbar;
