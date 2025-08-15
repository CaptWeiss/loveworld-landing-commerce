import Image from "next/image";
import Section from "@/components/ui/Section";

const publications = [
  {
    category: "WHITE PAPER",
    title: "Loveworld Trade & Investment Forum Set to Launch in Accra",
    img: "/figma/img_14.jpg",
  },
  {
    category: "POLICY BRIEF",
    title: "Market Protocols for Sovereign Church Trade Ecosystems",
    img: "/figma/img_24.jpg",
  },
  {
    category: "RESEARCH INSIGHT",
    title: "SBOs in Loveworld: Growth Patterns & Globalization Potential",
    img: "/figma/img_25.jpg",
  },
  {
    category: "RESEARCH INSIGHT",
    title: "Market Protocols for Sovereign Church Trade Ecosystems",
    img: "/figma/img_26.jpg",
  },
];

export default function Publications() {
  return (
    <Section id="publications">
      <h3 className="text-xl font-semibold">Recent Publications</h3>
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="md:col-span-2 relative h-72 rounded-xl overflow-hidden ring-1 ring-[--color-border]">
          <Image src={publications[0].img} alt={publications[0].title} fill className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-black/0" />
          <div className="absolute bottom-0 p-5 text-white">
            <div className="text-xs opacity-80">{publications[0].category}</div>
            <div className="font-semibold mt-1 max-w-xl">{publications[0].title}</div>
          </div>
        </div>
        {publications.slice(1).map((p, i) => (
          <div key={i} className="relative h-72 rounded-xl overflow-hidden ring-1 ring-[--color-border]">
            <Image src={p.img} alt={p.title} fill className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-black/0" />
            <div className="absolute bottom-0 p-4 text-white">
              <div className="text-xs opacity-80">{p.category}</div>
              <div className="font-semibold mt-1">{p.title}</div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}


