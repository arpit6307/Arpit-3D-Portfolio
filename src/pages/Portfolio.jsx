import { useState, useEffect } from 'react';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../firebase.js';
import Navbar          from '../components/Navbar.jsx';
import HeroSection     from '../components/HeroSection.jsx';
import AboutSection    from '../components/AboutSection.jsx';
import EducationSection from '../components/EducationSection.jsx';
import ProjectsSection from '../components/ProjectsSection.jsx';
import ContactSection  from '../components/ContactSection.jsx';
import Footer          from '../components/Footer.jsx';
import { CustomCursor, ScrollToTop } from '../components/CursorScrollTop.jsx';

export default function Portfolio() {
  const [heroPhoto, setHeroPhoto] = useState(null);

  useEffect(() => {
    getDoc(doc(db, 'settings', 'portfolio'))
      .then(snap => { if (snap.exists() && snap.data().heroPhoto) setHeroPhoto(snap.data().heroPhoto); })
      .catch(() => {});
  }, []);

  return (
    <>
      <CustomCursor />
      <ScrollToTop />
      <Navbar />
      <HeroSection heroPhoto={heroPhoto} />
      <AboutSection />
      <EducationSection />
      <ProjectsSection />
      <ContactSection />
      <Footer />
    </>
  );
}
