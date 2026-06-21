/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { LanguageProvider } from './context/LanguageContext';
import Header from './components/Header';
import Hero from './components/Hero';
import ExecutiveOverview from './components/ExecutiveOverview';
import About from './components/About';
import Services from './components/Services';
import FeaturedProject from './components/FeaturedProject';
import Process from './components/Process';
import WhyChooseUs from './components/WhyChooseUs';
import Portfolio from './components/Portfolio';
import Testimonials from './components/Testimonials';
import Faq from './components/Faq';
import ProposalForm from './components/ProposalForm';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';

export default function App() {
  const [selectedService, setSelectedService] = useState<string>('');

  const scrollAndPopulateService = (serviceTitle: string) => {
    setSelectedService(serviceTitle);
    const element = document.getElementById('proposal');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToProposal = () => {
    const element = document.getElementById('proposal');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <LanguageProvider>
      <div className="bg-brand-ice font-sans text-brand-charcoal min-h-screen selection:bg-brand-gold selection:text-brand-charcoal overflow-x-hidden antialiased">
        {/* Header - Fixed navigation with scroll blur and CTA actions */}
        <Header onQuoteClick={scrollToProposal} />

        {/* Hero Section - Capa of executive report, blueprint lines, floating keynotes */}
        <Hero onQuoteClick={scrollToProposal} />

        {/* Executive Overview - Bento grid of quality alignment, budget variance metrics */}
        <ExecutiveOverview />

        {/* About the Partnership - Massachusetts warranty badge, credentials certification card */}
        <About />

        {/* Services Section - Interactive cards with bullet highlights */}
        <Services onQuoteWithService={scrollAndPopulateService} />

        {/* Featured Case Study - 71 Conant St Beverly MA, elegant file dossier with spec details */}
        <FeaturedProject />

        {/* Process Section - Vertical timeline with numbered phases */}
        <Process />

        {/* Why Choose Us - Corporate philosophy, premium pride metrics */}
        <WhyChooseUs />

        {/* Portfolio Gallery - Interactive categorial filters and spec detail inspection pop-up modals */}
        <Portfolio />

        {/* Testimonial Slider - Certified social reports and client testimonials */}
        <Testimonials />

        {/* Frequently Asked Questions */}
        <Faq />

        {/* Proposal Request - Multi-step interactive budget/RFP upload form */}
        <ProposalForm initialServiceType={selectedService} />

        {/* Contact Section - Hours, hotline, dynamic blueprint radar coordinate map of Beverly MA */}
        <Contact onQuoteClick={scrollToProposal} />

        {/* Footer - Back-to-top, copyright certification badges */}
        <Footer />

        {/* Floating visionOS glassmorphic back to top button */}
        <BackToTop />
      </div>
    </LanguageProvider>
  );
}
