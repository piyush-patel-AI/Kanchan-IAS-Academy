import { EnquiryProvider } from "@/components/EnquiryContext";
import Navbar from "@/components/Navbar";
import Hero3D from "@/components/Hero3D";
import ScrollStory from "@/components/ScrollStory";
import CourseTabs from "@/components/CourseTabs";
import Reviews from "@/components/Reviews";
import FounderCard from "@/components/FounderCard";
import FaqAccordion from "@/components/FaqAccordion";
import WhatsappCta from "@/components/WhatsappCta";
import Footer from "@/components/Footer";
import WhatsappDock from "@/components/WhatsappDock";

export default function HomePage() {
  return (
    <EnquiryProvider>
      <Navbar />
      <main className="flex-1">
        <Hero3D />
        <ScrollStory />
        <CourseTabs />
        <Reviews />
        <FounderCard />
        <FaqAccordion />
        <WhatsappCta />
      </main>
      <Footer />
      <WhatsappDock />
    </EnquiryProvider>
  );
}
