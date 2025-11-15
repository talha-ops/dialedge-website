import React from 'react';
import HeroSection from './sections/HeroSection';
import TextCarouselSection from './sections/TextCarouselSection';
import ServicesSection from './sections/ServicesSection';
import IndustriesSection from './sections/IndustriesSection';
import FeaturesSection from './sections/FeaturesSection';
import ProcessSection from './sections/ProcessSection';
import ImpactSection from './sections/ImpactSection';
import TestimonialsSection from './sections/TestimonialsSection';
import TeamSection from './sections/TeamSection';
import CTASection from './sections/CTASection';
import GlobalReachSection from './sections/GlobalReachSection';
import FooterSection from './sections/FooterSection';

const LandingPage = () => {
  return (
    <>
      <HeroSection />
      <ServicesSection />
      <IndustriesSection />
      <FeaturesSection />
      <TextCarouselSection />
      <ProcessSection />
      <ImpactSection />
      <TextCarouselSection />
      <TestimonialsSection />
      <TeamSection />
      <CTASection />
      <GlobalReachSection />
      <FooterSection />
    </>
  );
};

export default LandingPage;
