import Preloader from "@/components/Preloader";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Manifesto from "@/components/Manifesto";
import Features from "@/components/Features";
import Session from "@/components/Session";
import Numbers from "@/components/Numbers";
import Voices from "@/components/Voices";
import Pricing from "@/components/Pricing";
import Faq from "@/components/Faq";
import Closing from "@/components/Closing";

export default function Home() {
  return (
    <>
      <Preloader />
      <Nav />
      <main id="main">
        <Hero />
        <Manifesto />
        <Features />
        <Session />
        <Numbers />
        <Voices />
        <Pricing />
        <Faq />
      </main>
      <Closing />
    </>
  );
}
