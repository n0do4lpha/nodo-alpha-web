/**
 * Main Application Component
 * Handles routing, smooth scrolling (Lenis), and page transitions
 * Optimized with React.memo to prevent unnecessary re-renders
 */
import { useEffect, useRef, memo } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Navbar from './components/ui/Navbar';
import Footer from './components/ui/Footer';
import Home from './pages/Home';
import Process from './pages/Process';
import About from './pages/About';
import Lenis from 'lenis';
import PageTransition from './components/ui/PageTransition';
import SettingsToggle from './components/ui/SettingsToggle';
import ScrollProgress from './components/ui/ScrollProgress';
import Aura from './components/ui/Aura';

/**
 * AppContent Component
 * Manages smooth scrolling and scroll-to-top on route changes
 */
function AppContent() {
  const location = useLocation();
  const lenisRef = useRef<Lenis | null>(null);

  // Initialize Lenis smooth scrolling
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
    });

    lenisRef.current = lenis;

    // Animation frame loop for smooth scrolling
    let rafId: number;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }

    rafId = requestAnimationFrame(raf);

    // Cleanup: destroy Lenis and cancel animation frame
    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Scroll to top on route change (with Lenis support)
  useEffect(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-background font-sans antialiased text-text flex flex-col transition-colors duration-500">
      <Navbar />
      <SettingsToggle />
      <ScrollProgress />
      <Aura />
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<PageTransition><Home /></PageTransition>} />
            <Route path="/proceso" element={<PageTransition><Process /></PageTransition>} />
            <Route path="/nosotros" element={<PageTransition><About /></PageTransition>} />
          </Routes>
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  );
}

/**
 * Root App Component
 * Wraps application with Router
 */
function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

// Memoize to prevent unnecessary re-renders
export default memo(App);
