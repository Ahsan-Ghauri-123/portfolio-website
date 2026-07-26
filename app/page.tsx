import { Sidebar } from "@/components/Sidebar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Skills } from "@/components/Skills";
import { Resume } from "@/components/Resume";
import { Portfolio } from "@/components/Portfolio";
import { Services, WhyWorkWithMe } from "@/components/Services";
import { Contact, WhatsAppFloat } from "@/components/Contact";

export default function Home() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-[var(--surface)]">
      <Sidebar />
      <div className="main-content">
        <Hero />
        <About />
        <Skills />
        <Resume />
        <Portfolio />
        <Services />
        <WhyWorkWithMe />
        <Contact />
        <footer className="border-t border-[var(--line)] bg-[var(--surface-2)] px-6 py-8 text-center text-sm text-[var(--muted)]">
          © {new Date().getFullYear()} Engr. Muhammad Ahsan Ghauri. All rights
          reserved.
        </footer>
      </div>
      <WhatsAppFloat />
    </div>
  );
}
