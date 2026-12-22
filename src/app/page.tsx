import About from "@/components/About";
import Contact from "@/components/Contact";
import Experience from "@/components/Experience";
import Hero from "@/components/Hero";
import Performance from "@/components/Performance";
import Projects from "@/components/Projects";
import Shell from "@/components/Shell";
import Skills from "@/components/Skills";
import { profile } from "@/lib/data";

export default function Home() {
  return (
    <Shell>
      <Hero />
      <About />
      <Experience />
      <Performance />
      <Skills />
      <Projects />
      <Contact />
      <footer className="px-6 py-10 text-center font-mono text-xs text-muted">
        &copy; {profile.name} &middot; built with Next.js &middot; press Ctrl+K
      </footer>
    </Shell>
  );
}
