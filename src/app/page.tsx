import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { StrategicPlatforms } from "@/components/sections/StrategicPlatforms";
import { Spotlight } from "@/components/sections/Spotlight";
import { MediaCenter } from "@/components/sections/MediaCenter";
import { BusinessRegistry } from "@/components/sections/BusinessRegistry";
import { EnterpriseThrough } from "@/components/sections/EnterpriseThrough";
import { RecentPublications } from "@/components/sections/RecentPublications";
import { MissionQuote } from "@/components/sections/MissionQuote";
import { StrategicInsight } from "@/components/sections/StrategicInsight";
import { CommerceGlobalChart } from "@/components/sections/CommerceGlobalChart";

export default function Page() {
  return (
    <main className="flex min-h-svh flex-col w-full">
      <Header />
      <Hero />
      <EnterpriseThrough />
      <Spotlight />
      <BusinessRegistry />
      <StrategicPlatforms />
      <MissionQuote />
      <StrategicInsight />
      <CommerceGlobalChart />
      <RecentPublications />
      <MediaCenter />
      <Footer />
    </main>
  );
}
