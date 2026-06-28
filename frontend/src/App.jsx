import { useEffect, useState, lazy, Suspense } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTopButton from "./components/ScrollToTopButton";

// Lazy Loaded Pages
const Home = lazy(() => import("./pages/Home"));
const AboutPage = lazy(() => import("./pages/AboutPage"));
const FeaturesPage = lazy(() => import("./pages/FeaturesPage"));
const ToolsPage = lazy(() => import("./pages/ToolsPage"));
const ContactPage = lazy(() => import("./pages/ContactPage"));

const HostingService = lazy(() => import("./pages/services/HostingService"));
const WebDev = lazy(() => import("./pages/services/WebDev"));
const AIHosting = lazy(() => import("./pages/services/AIHosting"));
const MobileDev = lazy(() => import("./pages/services/MobileDev"));
const WordPressDev = lazy(() => import("./pages/services/WordPressDev"));
const DynamicSite = lazy(() => import("./pages/services/DynamicSite"));

const POSSystem = lazy(() => import("./pages/ai/POSSystem"));
const RAGCharts = lazy(() => import("./pages/ai/RAGCharts"));
const AgenticAI = lazy(() => import("./pages/ai/AgenticAI"));
const Chatbot = lazy(() => import("./pages/ai/Chatbot"));
const GenAI = lazy(() => import("./pages/ai/GenAI"));

const LLMPage = lazy(() => import("./pages/LLMPage"));
const RAGPage = lazy(() => import("./pages/RAGPage"));
const OtherSolutions = lazy(() => import("./pages/OtherSolutions"));

import { BackgroundGradientAnimation } from "./components/BackgroundGradientAnimation";
import Lenis from "lenis";

// For Chatbot
import { ChatBot } from "./components/chatbot";


const App = () => {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("theme") || "dark";
  });
  const { pathname } = useLocation();

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  // Ultra-Smooth Scroll Implementation (Lenis)
  useEffect(() => {
    const lenis = new Lenis({
      duration: 0.8,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      direction: 'vertical',
      gestureDirection: 'vertical',
      smoothHorizontal: false,
      mouseMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
      infinite: false,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    // Sync Lenis with route changes
    lenis.scrollTo(0, { immediate: true });

    return () => {
      lenis.destroy();
    };
  }, [pathname]);

  const toggleTheme = () => setTheme((t) => (t === "light" ? "dark" : "light"));



  return (
    <div
      className="app-root"
      style={{
        background: pathname === "/" ? "transparent" : "var(--bg)",
        transition: "background 0.3s ease",
      }}
    >
      <div className="noise-overlay" />
      {/* ── Global Fixed Background (Home only) ── */}
      {pathname === "/" && (
        <BackgroundGradientAnimation
          gradientBackgroundStart={theme === "dark" ? "rgb(8, 12, 20)" : "rgb(255, 255, 255)"}
          gradientBackgroundEnd={theme === "dark" ? "rgb(5, 10, 20)" : "rgb(240, 244, 255)"}
          firstColor={theme === "dark" ? "37, 99, 235" : "37, 99, 235"}
          secondColor={theme === "dark" ? "108, 0, 162" : "14, 165, 233"}
          thirdColor={theme === "dark" ? "0, 17, 82" : "56, 189, 248"}
          fourthColor={theme === "dark" ? "14, 165, 233" : "186, 230, 253"}
          fifthColor={theme === "dark" ? "8, 12, 20" : "241, 245, 249"}
          pointerColor={theme === "dark" ? "140, 100, 255" : "37, 99, 235"}
        />
      )}

      <Navbar theme={theme} toggleTheme={toggleTheme} />

      <Suspense fallback={<div style={{ background: 'var(--bg)', height: '100vh' }} />}>
        <Routes>
          <Route path="/" element={<Home theme={theme} />} />
          <Route path="/about" element={<AboutPage theme={theme} />} />
          <Route path="/contact" element={<ContactPage theme={theme} />} />

          {/* Services */}
          <Route path="/services/hosting" element={<HostingService theme={theme} />} />
          <Route path="/services/web-dev" element={<WebDev theme={theme} />} />
          <Route path="/services/ai-hosting" element={<AIHosting theme={theme} />} />
          <Route path="/services/mobile-dev" element={<MobileDev theme={theme} />} />
          <Route path="/services/wordpress" element={<WordPressDev theme={theme} />} />
          <Route path="/services/dynamic-site" element={<DynamicSite theme={theme} />} />

          {/* AI */}
          <Route path="/ai/pos-system" element={<POSSystem theme={theme} />} />
          <Route path="/ai/rag-charts" element={<RAGCharts theme={theme} />} />
          <Route path="/ai/agentic-ai" element={<AgenticAI theme={theme} />} />
          <Route path="/ai/chatbot" element={<Chatbot theme={theme} />} />
          <Route path="/ai/gen-ai" element={<GenAI theme={theme} />} />

          {/* Standalone */}
          <Route path="/llm" element={<LLMPage theme={theme} />} />
          <Route path="/rag" element={<RAGPage theme={theme} />} />
          <Route path="/solutions/others" element={<OtherSolutions theme={theme} />} />

          {/* Legacy routes or fallback */}
          <Route path="/services" element={<FeaturesPage theme={theme} />} />
          <Route path="/tools" element={<ToolsPage />} />
        </Routes>
      </Suspense>

      <Footer theme={theme} />
      <ScrollToTopButton />

      {/* Chatbot */}
      <ChatBot />
    </div>
  );
};

export default App;

