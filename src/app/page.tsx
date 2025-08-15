import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import DrivingGrowth from "@/components/sections/DrivingGrowth";
import Spotlight from "@/components/sections/Spotlight";
import RegistryExplore from "@/components/sections/RegistryExplore";
import StrategicPlatforms from "@/components/sections/StrategicPlatforms";
import MissionQuote from "@/components/sections/MissionQuote";
import Digest from "@/components/sections/Digest";
import Charts from "@/components/sections/Charts";
import Publications from "@/components/sections/Publications";
import MediaCenter from "@/components/sections/MediaCenter";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#f6f7fb] text-gray-900">
      <Header />
      <main>
        <Hero />
        <DrivingGrowth />
        <Spotlight />
        <RegistryExplore />
        <StrategicPlatforms />
        <MissionQuote />
        <Digest />
        <Charts />
        <Publications />
        <MediaCenter />
      </main>
      <Footer />
    </div>
  );
}
