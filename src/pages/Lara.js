import React from 'react';
import ProfileCard from '../components/ProfileCard';
import { laraProfile } from '../data/candidates';
import Footer from '../components/Footer';

const Lara = () => {
  return (
    <>
      <section className="min-h-screen relative h-screen w-full bg-[#006A74] overflow-hidden flex items-center justify-center py-20">
        <div className="container mx-auto px-4">
          <ProfileCard profile={laraProfile} accentColor="#006A74" />
        </div>
      </section>
      <Footer />
    </>
  );
};

export default Lara;