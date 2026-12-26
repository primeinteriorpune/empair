/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {useState} from 'react';
import {About} from './components/About';
import {Contact} from './components/Contact';
import {Features} from './components/Features';
import {FloatingActions} from './components/FloatingActions';
import {Footer} from './components/Footer';
import {Hero} from './components/Hero';
import {Navbar} from './components/Navbar';
import {Portfolio} from './components/Portfolio';
import {Process} from './components/Process';
import {Services} from './components/Services';
import {StatsBar} from './components/StatsBar';
import {Testimonials} from './components/Testimonials';

export default function App() {
  const [selectedServicePreset, setSelectedServicePreset] = useState<
    string | undefined
  >(undefined);

  const scrollToContact = (serviceTitle?: string) => {
    if (serviceTitle) {
      setSelectedServicePreset(serviceTitle);
    }
    const target = document.getElementById('contact');
    if (target) {
      target.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  };

  return (
    <div className="min-h-screen bg-[#0D0D0D] text-white font-sans">
      <Navbar onConsultationClick={() => scrollToContact()} />
      <main>
        <Hero onConsultationClick={() => scrollToContact()} />
        <StatsBar />
        <Features />
        <About onConsultationClick={() => scrollToContact()} />
        <Services onSelectServiceForContact={scrollToContact} />
        <Portfolio />
        <Process />
        <Testimonials />
        <Contact selectedServicePreset={selectedServicePreset} />
      </main>
      <Footer />
      <FloatingActions />
    </div>
  );
}
