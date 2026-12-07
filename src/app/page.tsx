import { CartProvider } from "@/components/Cart";
import { Cursor, Loader, Navbar, ScrollProgress } from "@/components/Chrome";
import SmoothScroll from "@/components/SmoothScroll";
import DeveloperIntro from "@/components/developer/DeveloperIntro";
import ChipLab from "@/components/sections/ChipLab";
import Flavours from "@/components/sections/Flavours";
import Footer from "@/components/sections/Footer";
import Gallery from "@/components/sections/Gallery";
import Heritage from "@/components/sections/Heritage";
import Hero from "@/components/sections/Hero";
import Marquee from "@/components/sections/Marquee";
import Order from "@/components/sections/Order";
import Process from "@/components/sections/Process";
import Stats from "@/components/sections/Stats";
import Story from "@/components/sections/Story";
import Testimonials from "@/components/sections/Testimonials";

export default function Home() {
  return (
    <SmoothScroll>
      <CartProvider>
        <Loader />
        <ScrollProgress />
        <Navbar />
        <Cursor />
        <main>
          <Hero />
          <Marquee />
          <Story />
          <Process />
          <Flavours />
          <Stats />
          <Heritage />
          <ChipLab />
          <Testimonials />
          <Gallery />
          <Order />
        </main>
        <Footer />
        <DeveloperIntro />
      </CartProvider>
    </SmoothScroll>
  );
}
