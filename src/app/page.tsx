import { Hero } from "@/components/sections/Hero";
import { AboutStatement } from "@/components/sections/AboutStatement";
import { Services } from "@/components/sections/Services";
import { SelectedWorks } from "@/components/sections/SelectedWorks";
import { Labs } from "@/components/sections/Labs";
import { Faq } from "@/components/sections/Faq";
import { Contact } from "@/components/sections/Contact";


export default function Home() {
  return (
    <main className="min-h-screen bg-ice-100">
      <Hero videoSrc="/videos/hero-reel.mp4"/>
      <AboutStatement />
      <Services />
      <SelectedWorks />
      <Labs />
      <Faq />
      <Contact />
    </main>
  );
}