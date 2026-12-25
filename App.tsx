import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { getRouteSEO, SITE_URL } from './seo';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutHero } from './components/AboutHero';
import { About } from './components/About';
import { CoreCategories } from './components/CoreCategories';
import { Courses } from './components/Courses';
import { CoursesHero } from './components/CoursesHero';
import { DetailedCourseList } from './components/DetailedCourseList';
import { Achievements } from './components/Achievements';
import { MissionVision } from './components/MissionVision';
import { Testimonials } from './components/Testimonials';
import { TechnicalRoadmap } from './components/TechnicalRoadmap';
import { IndustryInsights } from './components/IndustryInsights';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { FAQ } from './components/FAQ';
import { Stories } from './components/Stories';


const ScrollToTop = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    // If there is a hash, scroll to the element
    if (hash) {
      setTimeout(() => {
        const id = hash.replace('#', '');
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      // If no hash, scroll to top
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  return null;
};

const SEOUpdater = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const seo = getRouteSEO(pathname);
    document.title = seo.title;

    const setMeta = (selector: string, attr: string, value: string) => {
      let el = document.querySelector(selector);
      if (el) {
        el.setAttribute(attr, value);
      }
    };

    const canonicalUrl = `${SITE_URL}${seo.path === '/' ? '/' : seo.path}`;
    setMeta('meta[name="description"]', 'content', seo.description);
    setMeta('meta[name="keywords"]', 'content', seo.keywords);
    setMeta('link[rel="canonical"]', 'href', canonicalUrl);
    setMeta('meta[property="og:title"]', 'content', seo.title);
    setMeta('meta[property="og:description"]', 'content', seo.description);
    setMeta('meta[property="og:url"]', 'content', canonicalUrl);
    setMeta('meta[name="twitter:title"]', 'content', seo.title);
    setMeta('meta[name="twitter:description"]', 'content', seo.description);
  }, [pathname]);

  return null;
};

const PageTransition = ({ children }: { children?: React.ReactNode }) => (
  <motion.div
    initial={{ opacity: 0, filter: "blur(10px)", y: 20 }}
    animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
    exit={{ opacity: 0, filter: "blur(10px)", y: -20 }}
    transition={{ duration: 0.4, ease: "easeOut" }}
    className="h-full"
  >
    {children}
  </motion.div>
);

const HomePage = () => (
  <PageTransition>
    <Hero />
    <About />
    <CoreCategories />
    <Courses />
    <Testimonials />
    <TechnicalRoadmap />
    <IndustryInsights />
  </PageTransition>
);

const AboutPage = () => (
  <PageTransition>
    <AboutHero />
    <About />
    <MissionVision />
    <CoreCategories />
    <Courses />
    <Achievements />
    <Testimonials />
    <TechnicalRoadmap />
    <IndustryInsights />
  </PageTransition>
);

const CoursesPage = () => (
  <PageTransition>
    <CoursesHero />
    <CoreCategories />
    <DetailedCourseList />
    <FAQ />
    <IndustryInsights />
  </PageTransition>
);

const ContactPage = () => (
  <PageTransition>
    <div className="pt-24 min-h-[80vh]">
      <Contact />
    </div>
  </PageTransition>
);

const StoriesPage = () => (
  <PageTransition>
    <Stories />
  </PageTransition>
);

const AnimatedRoutes = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/courses" element={<CoursesPage />} />
        <Route path="/stories" element={<StoriesPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="*" element={<HomePage />} />
      </Routes>
    </AnimatePresence>
  );
};

export const AppLayout: React.FC = () => (
  <>
    <ScrollToTop />
    <SEOUpdater />
    <div className="min-h-screen bg-oscorp-primary font-sans selection:bg-oscorp-accent selection:text-oscorp-secondary flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <AnimatedRoutes />
      </main>
      <Footer />
    </div>
  </>
);

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  );
};

export default App;