import { EnquiryProvider } from "@/components/EnquiryContext";
import SiteLoaderSlot from "@/components/SiteLoaderSlot";
import Navbar from "@/components/Navbar";
import TopHalf from "@/components/TopHalf";
import CourseTabs from "@/components/CourseTabs";
import FounderCard from "@/components/FounderCard";
import FaqAccordion from "@/components/FaqAccordion";
import WhatsappCta from "@/components/WhatsappCta";
import Footer from "@/components/Footer";
import WhatsappDock from "@/components/WhatsappDock";

export default function HomePage() {
  return (
    <EnquiryProvider>
      {/* Reserved slot for a future custom site loader */}
      <SiteLoaderSlot />
      <Navbar />
      <main className="flex-1">
        {/* Top half: persistent fixed 3D book canvas + Hero + 2-stage scroll story */}
        <TopHalf />
        {/* Lower half (unchanged) */}
        <CourseTabs />
        <FounderCard />
        <FaqAccordion />
        <WhatsappCta />
      </main>
      <Footer />
      <WhatsappDock />
    </EnquiryProvider>
  );
}
