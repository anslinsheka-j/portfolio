import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Overview from './components/Overview';
import Features from './components/Features';
import Architecture from './components/Architecture';
import Workflow from './components/Workflow';
import FrontendDetails from './components/FrontendDetails';
import BackendDetails from './components/BackendDetails';
import ApiDocumentation from './components/ApiDocumentation';
import DatabaseDesign from './components/DatabaseDesign';
import ScreenshotGallery from './components/ScreenshotGallery';
import Integration from './components/Integration';
import Testing from './components/Testing';
import Results from './components/Results';
import FutureEnhancements from './components/FutureEnhancements';
import Developer from './components/Developer';
import ExploreProject from './components/ExploreProject';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';

function App() {
  return (
    <div className="min-h-screen bg-slatebg text-textmain flex flex-col font-sans selection:bg-primary/20 selection:text-primary">
      {/* Scroll Progress Indicator & Back to Top */}
      <ScrollToTop />

      {/* Sticky Navigation Bar */}
      <Navbar />

      {/* Main Showcase Flow */}
      <main className="flex-1">
        {/* Hero Section */}
        <Hero />

        {/* Project Overview */}
        <Overview />

        {/* Key Features */}
        <Features />

        {/* System Architecture */}
        <Architecture />

        {/* How the System Works (Workflow) */}
        <Workflow />

        {/* Frontend Implementation */}
        <FrontendDetails />

        {/* Backend Implementation */}
        <BackendDetails />

        {/* REST API Documentation */}
        <ApiDocumentation />

        {/* Database Design */}
        <DatabaseDesign />

        {/* Application Screenshots & Lightbox */}
        <ScreenshotGallery />

        {/* Frontend-Backend Integration & CORS */}
        <Integration />

        {/* Testing and Validation */}
        <Testing />

        {/* Project Results */}
        <Results />

        {/* Future Enhancements */}
        <FutureEnhancements />

        {/* Project Developer Profile */}
        <Developer />

        {/* Explore the Project & Artifacts */}
        <ExploreProject />

        {/* Contact & Inquiry */}
        <Contact />
      </main>

      {/* Professional Footer */}
      <Footer />
    </div>
  );
}

export default App;
