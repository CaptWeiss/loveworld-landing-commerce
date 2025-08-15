import Image from "next/image";
import Section from "@/components/ui/Section";

const platforms = [
  {
    title: "Tech Startup Growth Initiative (TSGI)",
    img: "/figma/img_19.jpg",
  },
  {
    title: "Loveworld Trade & Investment Forum (LTIF)",
    img: "/figma/img_20.jpg",
  },
  {
    title: "Export Readiness Program (ERP)",
    img: "/figma/img_21.jpg",
  },
  {
    title: "Business Expansion & Growth Initiative (BEGIN)",
    img: "/figma/img_22.jpg",
  },
];

export default function StrategicPlatforms() {
  return (
    <Section id="initiatives">
      <h3 className="text-xl font-semibold">Impactful Strategic Platforms</h3>
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {platforms.map((p, idx) => (
          <div key={idx} className="relative h-72 rounded-xl overflow-hidden shadow-sm ring-1 ring-[--color-border]">
            <Image src={p.img} alt={p.title} fill className="object-cover" />
            <div className="absolute inset-0 bg-black/30" />
            <div className="absolute inset-x-0 bottom-0 p-4 text-white text-sm font-medium">
              {p.title}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}


