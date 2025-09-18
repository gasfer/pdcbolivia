import React from 'react';
import ProfileCard from '../components/ProfileCard';
import { rodrigoProfile } from '../data/candidates';
import Footer from '../components/Footer';

const Rodrigo = () => {
  return (
    <>
      <section className="min-h-screen flex items-center justify-center py-20 relative h-screen w-full bg-[#006A74] overflow-hidden">
        <div className="container mx-auto px-4">
          <ProfileCard profile={rodrigoProfile} accentColor="#FF1E18" />
        </div>
      </section>
      <Footer />
    </>
  );
};

export default Rodrigo;