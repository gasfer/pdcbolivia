import React from 'react';
import Hero from '../components/Hero';
import ProfileCard from '../components/ProfileCard';
import { rodrigoProfile, laraProfile } from '../data/candidates';
import ProposalsSection from '../components/ProposalsSection';
import NewsCarousel from '../components/NewsCarousel';
import GallerySection from '../components/GallerySection';
import ContactSection from '../components/ContactSection';
import TransparencySection from '../components/TransparencySection';
import Footer from '../components/Footer';

const Home = () => {
  return (
    <>
      <Hero />
      <section className="py-20 relative h-screen w-full bg-[#006A74] overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <ProfileCard profile={rodrigoProfile} accentColor="#FF1E18" />
            <ProfileCard profile={laraProfile} accentColor="#006A74" />
          </div>
        </div>
      </section>
      <ProposalsSection />
      <NewsCarousel />
      <GallerySection />
      <ContactSection />
      <TransparencySection />
      <Footer />
    </>
  );
};

export default Home;