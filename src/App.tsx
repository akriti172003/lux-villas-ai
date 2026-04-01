import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { AIAssistant } from './components/AIAssistant';
import { Footer } from './components/Footer';
import { ScrollToTop } from './components/ScrollToTop';
import { Loader2 } from 'lucide-react';

// Lazy load pages for performance
const Home = lazy(() => import('./pages/Home').then(module => ({ default: module.Home })));
const VillaDetail = lazy(() => import('./pages/VillaDetail').then(module => ({ default: module.VillaDetail })));
const Destinations = lazy(() => import('./pages/Destinations').then(module => ({ default: module.Destinations })));
const Experiences = lazy(() => import('./pages/Experiences').then(module => ({ default: module.Experiences })));
const About = lazy(() => import('./pages/About').then(module => ({ default: module.About })));
const Contact = lazy(() => import('./pages/Contact').then(module => ({ default: module.Contact })));

const LoadingScreen = () => (
  <div className="h-screen w-full flex items-center justify-center bg-black">
    <Loader2 className="w-8 h-8 text-white animate-spin" />
  </div>
);

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen bg-black text-white selection:bg-white selection:text-black">
        <Navbar />
        
        <Suspense fallback={<LoadingScreen />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/villa/:id" element={<VillaDetail />} />
            <Route path="/destinations" element={<Destinations />} />
            <Route path="/experiences" element={<Experiences />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </Suspense>

        <Footer />
        <AIAssistant />
      </div>
    </Router>
  );
}
