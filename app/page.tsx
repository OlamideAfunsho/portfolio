import About from "@/components/About";
import Contact from "@/components/Contact";
import Experience from "@/components/Experience";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import Work from "@/components/Work";
import Image from "next/image";


export default function Home() {
  return (
    <>
    <div className="min-h-screen flex flex-col px-6 pb-6 pt-14 sm:px-32 sm:pb-9 sm:pt-20">
      <Navbar />
      <main>
        <Hero />
        <Work />
        <Experience />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
    </>
  );
}
