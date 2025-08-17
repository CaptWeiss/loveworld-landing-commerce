import Image from "next/image";
import content from "@/content/content.json";
import { img } from "@/lib/images";

export function Publications() {
  const items = content.publications.items;
  const images = [img(4), img(5), img(6)];
  return (
    <section className="w-full px-6 py-16">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-baseline justify-between mb-6">
          <h2 className="text-2xl sm:text-3xl font-semibold">{content.publications.heading}</h2>
          <a className="text-blue-600 text-sm" href="#">See All Publications</a>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((post, idx) => (
            <article key={post.title} className="rounded-lg border border-neutral-200 overflow-hidden">
              <div className="relative h-40">
                {images[idx] ? (
                  <Image src={images[idx]!} alt="" fill className="object-cover" />
                ) : (
                  <div className="absolute inset-0 bg-neutral-100" />
                )}
              </div>
              <div className="p-4">
                <span className="text-xs uppercase text-neutral-500">{post.badge}</span>
                <h3 className="mt-1 font-medium">{post.title}</h3>
                <p className="text-xs text-neutral-500 mt-2">{post.meta}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
