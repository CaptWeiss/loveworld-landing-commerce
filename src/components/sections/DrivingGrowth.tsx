import Image from "next/image";
import Section from "@/components/ui/Section";
import Button from "@/components/ui/Button";
import Chip from "@/components/ui/Chip";

const items = [
  {
    title: "Loveworld Programs",
    description:
      "Zoe Organics, led by Sister Tolu Adesanya, has emerged as a standout SBO in the Faith & Wellness sector...",
    cta: "Learn More",
    img: "/figma/img_4.jpg",
  },
  {
    title: "Online Marketplace",
    description: "",
    cta: "Explore",
    img: "/figma/img_5.jpg",
  },
  {
    title: "Business Registry",
    description: "",
    cta: "Register",
    img: "/figma/img_6.jpg",
  },
  {
    title: "Market Intelligence Hub",
    description: "",
    cta: "Discover",
    img: "/figma/img_7.jpg",
  },
];

export default function DrivingGrowth() {
  return (
    <Section id="programs">
      <h2 className="section-title">Driving economic growth through</h2>
      <div className="mt-6 grid grid-cols-1 md:grid-cols-4 gap-6">
        {items.map((item, idx) => (
          <div key={idx} className="relative rounded-xl overflow-hidden group bg-surface shadow-sm ring-1 ring-[--color-border]">
            <div className="relative h-52">
              <Image src={item.img} alt={item.title} fill className="object-cover" />
              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <div className="p-5 space-y-3">
              <Chip color={idx === 0 ? "blue" : "gray"}>{item.title}</Chip>
              {item.description && (
                <p className="text-sm text-gray-600 leading-relaxed">{item.description}</p>
              )}
              <Button variant="outline" size="sm" className="w-max">{item.cta}</Button>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}


