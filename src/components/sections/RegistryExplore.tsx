import content from "@/content/content.json";
import { img } from "@/lib/images";
import Image from "next/image";

export function RegistryExplore() {
  const items = content.registry.items.slice(0, 3);
  const images = [img(20), img(21), img(22)];
  return (
    <section className="w-full px-6 py-16 bg-neutral-50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-semibold mb-6">{content.registry.heading}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {items.map((item, idx) => (
            <div key={item.title} className="rounded-lg border border-neutral-200 overflow-hidden">
              <div className="relative h-36">
                {images[idx] ? (
                  <Image src={images[idx]!} alt="" fill className="object-cover" />
                ) : (
                  <div className="absolute inset-0 bg-neutral-100" />
                )}
              </div>
              <div className="p-4 flex items-center justify-between">
                <h3 className="font-medium pr-4">{item.title}</h3>
                <button className="text-blue-600 text-sm whitespace-nowrap">{item.cta}</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
