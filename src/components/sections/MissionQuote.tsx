import Image from "next/image";
import Section from "@/components/ui/Section";

export default function MissionQuote() {
  return (
    <Section container>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        <div>
          <div className="inline-flex items-center gap-2 text-xs text-gray-600">
            <button className="px-3 py-1 rounded-full bg-gray-100">Our Mission</button>
            <button className="px-3 py-1 rounded-full">Our Vision</button>
          </div>
          <blockquote className="mt-6 text-2xl md:text-3xl font-medium text-gray-900 leading-relaxed">
            To establish dominion and global influence through strategic commerce, driving unprecedented prosperity and economic empowerment across the nations—advancing the mission and impact of the Loveworld Nation.
          </blockquote>
          <p className="mt-6 text-sm text-gray-600">Stephanie Oforka — Head of Commerce, Loveworld Inc</p>
        </div>
        <div className="relative h-80 rounded-2xl overflow-hidden">
          <Image
            fill
            className="object-cover"
            alt="Portrait"
            src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1200&auto=format&fit=crop"
          />
        </div>
      </div>
    </Section>
  );
}


