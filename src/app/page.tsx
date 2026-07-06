import { Header } from "@/components/landing/header";
import { Hero } from "@/components/landing/hero";
import { About } from "@/components/landing/about";
import { Services } from "@/components/landing/services";
import { Subscribe } from "@/components/landing/subscribe";
import { Sponsors } from "@/components/landing/sponsors";
import { Contact } from "@/components/landing/contact";
import { Footer } from "@/components/landing/footer";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-grow">
        <Hero />
        <About />
        <Services />
        <Subscribe />
        <Sponsors />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
