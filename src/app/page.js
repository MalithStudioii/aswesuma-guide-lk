import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AdSlot from "@/components/AdSlot";
import EligibilityChecker from "@/components/EligibilityChecker";
import AppealGenerator from "@/components/AppealGenerator";
import StatusGuide from "@/components/StatusGuide";
import DocumentChecklist from "@/components/DocumentChecklist";
import CommunityComments from "@/components/CommunityComments";
import ShareBar from "@/components/ShareBar";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC]">
      <Navbar />

      <main className="flex-1 w-full max-w-5xl mx-auto px-3.5 sm:px-6 py-6 space-y-8">
        <HeroSection />

        <AdSlot id="monetag-top-banner" variant="banner" />

        <EligibilityChecker />

        <AppealGenerator />

        <AdSlot id="monetag-in-feed" variant="in-feed" />

        <StatusGuide />

        <DocumentChecklist />

        <CommunityComments />
      </main>

      <Footer />
      <ShareBar variant="sticky" />
    </div>
  );
}
