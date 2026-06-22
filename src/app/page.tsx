"use client";

import { useState } from "react";
import Preloader from "@/components/Preloader";
import SmoothScroll from "@/components/SmoothScroll";
import PageTransition from "@/components/motion/PageTransition";
import SmokeCursor from "@/components/motion/SmokeCursor";
import ScrollProgress from "@/components/motion/ScrollProgress";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Marquee from "@/components/Marquee";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Achievements from "@/components/Achievements";
import Audiences from "@/components/Audiences";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  const [loaded, setLoaded] = useState(false);

  return (
    <>
      {!loaded && <Preloader onComplete={() => setLoaded(true)} />}
      <PageTransition show={loaded}>
        <SmoothScroll>
          <SmokeCursor />
          <ScrollProgress />
          <div className="noise-overlay" aria-hidden="true" />
          <Header />
          <main id="main-content">
            <Hero />
            <About />
            <Marquee />
            <Projects />
            <Skills />
            <Experience />
            <Achievements />
            <Audiences />
            <Contact />
          </main>
          <Footer />
        </SmoothScroll>
      </PageTransition>
    </>
  );
}
