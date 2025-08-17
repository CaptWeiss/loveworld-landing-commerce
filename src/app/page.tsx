import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { RegistryExplore } from "@/components/sections/RegistryExplore";
import { StrategicPlatforms } from "@/components/sections/StrategicPlatforms";
import { MissionQuote } from "@/components/sections/MissionQuote";
import { Publications } from "@/components/sections/Publications";
import { Spotlight } from "@/components/sections/Spotlight";
import { MediaCenter } from "@/components/sections/MediaCenter";
import { BusinessRegistry } from "@/components/sections/BusinessRegistry";
import { EnterpriseThrough } from "@/components/sections/EnterpriseThrough";

export default function Page() {
  return (
    <main className="flex min-h-svh flex-col w-full">
      <Header />
      <Hero />
      <EnterpriseThrough />
      <Spotlight />
      <BusinessRegistry />
      <StrategicPlatforms />

      <RegistryExplore />
      <MissionQuote />
      <Publications />
      <MediaCenter />
      <Footer />
    </main>
  );
}
