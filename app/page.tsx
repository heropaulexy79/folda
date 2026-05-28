import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import PropertyGrid from "@/components/PropertyGrid";
import ChatWidget from "@/components/ChatWidget";
import Footer from "@/components/Footer";
import { properties } from "@/data/properties";

export default function Home() {
  return (
    <main className="min-h-screen relative">
      <Navbar />
      <Hero />
      <PropertyGrid properties={properties} />
      <ChatWidget />
      <Footer />
    </main>
  );
}
