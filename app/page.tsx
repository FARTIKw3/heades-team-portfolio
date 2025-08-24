import { About } from "@/components/About/About";
import { Contact } from "@/components/Contact/Contact";
import { Footer } from "@/components/Footer/Footer";
import { Hero } from "@/components/Hero/Hero";
import { Service } from "@/components/Service/Service";

export default function Home() {
  return (
    <div>
      <Hero />
      <Service />
      <About />
      <Contact />
      <Footer />
    </div>
  );
}
