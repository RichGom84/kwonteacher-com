import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Expertise from "@/components/sections/Expertise";
import References from "@/components/sections/References";
import Books from "@/components/sections/Books";
import Youtube from "@/components/sections/Youtube";
import Channels from "@/components/sections/Channels";
import Contact from "@/components/sections/Contact";
import Focus2027 from "@/components/sections/Focus2027";
import Programs from "@/components/sections/Programs";
import Review2026 from "@/components/sections/Review2026";
import News from "@/components/sections/News";
import Faq from "@/components/sections/Faq";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <Focus2027 />
        <About />
        <Expertise />
        <Programs />
        <References />
        <Review2026 />
        <News />
        <Books />
        <Youtube />
        <Channels />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
