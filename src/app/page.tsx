'use client';

import About from '@/common/components/sections/about';
import Contact from '@/common/components/sections/contact';
import Experience from '@/common/components/sections/experience';
import Hero from '@/common/components/sections/hero';
import Projects from '@/common/components/sections/projects';
import Skills from '@/common/components/sections/skills';

export default function Home() {
  return (
    <main className="flex min-h-screen  flex-col items-center p-0">
      <div className="relative w-full">
        <div className="relative bg-[url('/images/bg.png')] bg-cover bg-center bg-no-repeat dark:bg-none dark:bg-darkBg">
          <Hero />
          <About />
          <div
            className="absolute bottom-0 left-0 w-full h-32
        bg-gradient-to-t from-white to-transparent 
        dark:from-darkBg dark:to-transparent pointer-events-none"
          ></div>
        </div>
      </div>

      <Projects />
      <Experience />
      <Skills />
      <Contact />
    </main>
  );
}
