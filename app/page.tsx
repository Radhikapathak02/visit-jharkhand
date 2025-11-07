import Navbar from "./components/layout/Navbar";
import SideMenu from "./components/layout/SideMenu";

import Hero from "./components/home/Hero";
import Showcase from "./components/home/Showcase";
import Planner from "./components/home/Planner";
import PlacesToGo from "./components/home/PlacesToGo";
import TravelerStories from "./components/home/TravelerStories";
import FAQSection from "./components/home/FAQSection";
import About from "./components/home/About";
import Gallery from "./components/home/Gallery";
import Footer from "./components/home/Footer";

import { NavbarProvider } from "./components/layout/NavbarContext";

export default function Home() {
  return (
    <NavbarProvider>
      {/* ✅ Side menu is global */}
      

      {/* ✅ Navbar MUST be rendered inside Hero for correct positioning */}
      <Hero>
        <Navbar />
        
      </Hero>

      <main className="w-full min-h-screen">
        <Showcase />
        <Planner />
        <PlacesToGo />
        <TravelerStories />
        <FAQSection />
        <About />
        <Gallery />
        <Footer />
      </main>
    </NavbarProvider>
  );
}
