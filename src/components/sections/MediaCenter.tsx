import Image from "next/image";
import Section from "@/components/ui/Section";

const items = [
  {
    tag: "POLICY BRIEF",
    title: "Dept of Commerce partners with the World Economic Forum",
    img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop",
  },
  {
    tag: "POLICY BRIEF",
    title: "Jamaican Startup get $300k funding from the Dept of Commerce",
    img: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?q=80&w=1200&auto=format&fit=crop",
  },
  {
    tag: "POLICY BRIEF",
    title: "SmartR, the Nigerian Startup exits the market",
    img: "https://images.unsplash.com/photo-1454165205744-3b78555e5572?q=80&w=1200&auto=format&fit=crop",
  },
  {
    tag: "POLICY BRIEF",
    title: "Donald Trump and other World Leaders commission the new HQ",
    img: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=1200&auto=format&fit=crop",
  },
];

export default function MediaCenter() {
  return (
    <Section>
      <h3 className="text-xl font-semibold">Media Center</h3>
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {items.map((item, idx) => (
          <div key={idx} className="relative h-56 rounded-xl overflow-hidden ring-1 ring-[--color-border]">
            <Image src={item.img} alt={item.title} fill className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-black/0" />
            <div className="absolute bottom-0 p-4 text-white">
              <div className="text-[10px] opacity-80">{item.tag}</div>
              <div className="font-medium text-sm">{item.title}</div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}


