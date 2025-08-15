import Image from "next/image";
import Section from "@/components/ui/Section";

const cards = [
  {
    title: "Business Directory & Registration",
    img: "/figma/img_10.jpg",
  },
  {
    title: "SBO Collaboration & Business Support",
    img: "/figma/img_11.jpg",
  },
  {
    title: "Business Matching & Procurement Hub",
    img: "/figma/img_12.jpg",
  },
  {
    title: "Business Intelligence",
    img: "/figma/img_13.jpg",
  },
];

export default function RegistryExplore() {
  return (
    <Section id="registry">
      <h3 className="text-xl font-semibold">Explore Loveworld Business Registry</h3>
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map((card, i) => (
          <div key={i} className="relative h-64 rounded-xl overflow-hidden shadow-sm ring-1 ring-[--color-border]">
            <Image src={card.img} alt={card.title} fill className="object-cover" />
            <div className="absolute inset-0 bg-black/30" />
            <div className="absolute inset-x-0 bottom-0 p-4 text-white text-sm font-medium">
              {card.title}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}


