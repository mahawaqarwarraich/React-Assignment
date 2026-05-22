import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import AboutCard from "./components/AboutCard";
import SkillsCard from "./components/SkillsCard";
import ContactCard from "./components/ContactCard";
import Footer from "./components/Footer";
import "./App.css";

function MyApp() {
  const [showHeader, setShowHeader]   = useState(false);
  const [showAbout, setShowAbout]     = useState(false);
  const [showSkills, setShowSkills]   = useState(false);
  const [showContact, setShowContact] = useState(false);
  const [showFooter, setShowFooter]   = useState(false);

  // useEffect with interval/timeout to show each component one by one
  useEffect(() => {
    const t1 = setTimeout(() => setShowHeader(true),   500);
    const t2 = setTimeout(() => setShowAbout(true),   1500);
    const t3 = setTimeout(() => setShowSkills(true),  2500);
    const t4 = setTimeout(() => setShowContact(true), 3500);
    const t5 = setTimeout(() => setShowFooter(true),  4500);

    // Cleanup on unmount
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
      clearTimeout(t5);
    };
  }, []); // Empty dependency array = runs once on mount

  return (
    <div className="app">
      {showHeader  && <Header />}
      {showAbout   && <AboutCard />}
      {showSkills  && <SkillsCard />}
      {showContact && <ContactCard />}
      {showFooter  && <Footer />}
    </div>
  );
}

export default MyApp;
