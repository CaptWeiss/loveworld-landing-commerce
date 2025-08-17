"use client";

import { useEffect, useRef, useState } from "react";
import NextImage, { StaticImageData } from "next/image";

import slide1 from "@/assets/img/slide1.jpg";
import slide2 from "@/assets/img/slide2.jpg";
import slide3 from "@/assets/img/slide3.jpg";
import slide4 from "@/assets/img/slide4.png";
import slide5 from "@/assets/img/slide5.jpg";
import slide6 from "@/assets/img/slide6.jpg";
import { Button } from "../atoms/Button";

const slides: StaticImageData[] = [slide1, slide2, slide3, slide4, slide5, slide6].filter(Boolean) as StaticImageData[];

export function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [loaded, setLoaded] = useState<Set<number>>(() => new Set([0]));
  const intervalRef = useRef<number | null>(null);

  useEffect(() => {
    if (slides.length <= 1) return;
    if (intervalRef.current) window.clearInterval(intervalRef.current);
    intervalRef.current = window.setInterval(() => {
      const next = (activeIndex + 1) % slides.length;
      if (loaded.has(next)) {
        setActiveIndex(next);
      }
    }, 4000);
    return () => {
      if (intervalRef.current) window.clearInterval(intervalRef.current);
    };
  }, [activeIndex, loaded]);

  return (
    <section className="w-full px-0">
      <div className="w-full max-w-[1440px] mx-auto">
        <div className="relative w-full aspect-[5/2] overflow-hidden">
          {
            slides.map((src, index) => (
              <NextImage
                key={index}
                src={src}
                alt=""
                fill
                priority={!index}
                loading={!index ? undefined : "eager"}
                onLoad={() => {
                  setLoaded((prev) => {
                    const updated = new Set(prev);
                    updated.add(index);
                    return updated;
                  });
                }}
                data-active={index === activeIndex}
                className="object-cover absolute inset-0 transition-opacity duration-700 opacity-0 data-[active=true]:opacity-100"
              />
            ))}

          <div
            aria-hidden
            className="absolute inset-0 z-10 pointer-events-none"
            style={{
              background:
                "linear-gradient(44deg, rgba(0,0,0,0.53) 0%, rgba(0,0,0,0.41) 35%, rgba(0,0,0,0) 70%)",
            }}
          />
          <div
            aria-hidden
            className="absolute inset-x-0 bottom-0 h-1/2 z-10 pointer-events-none"
            style={{
              background: "linear-gradient(0deg, rgba(0,0,0,0.93) 0%, rgba(0,0,0,0) 70%)",
            }}
          />

          <div className="absolute inset-0 z-30 flex items-end">
            <div className="p-6 sm:p-8 md:p-10 lg:p-12 max-w-3xl">
              <h1 className="text-white text-3xl md:text-[3.5rem] font-medium max-w-[580px] leading-tight whitespace-pre-line mb-10">
                Loveworld Department of Commerce
                <span className="text-[1.25rem] md:text-lg block mt-4">
                  A National Infrastructure for Faith-Driven Commerce
                </span>
              </h1>
              <Button>Learn more</Button>
              <div className="flex items-center gap-2 mt-[2.125rem]">
                {slides.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    aria-label={`Go to slide ${i + 1}`}
                    onClick={() => setActiveIndex(i)}
                    data-active={i === activeIndex}
                    className="h-2 w-2 sm:h-2.5 sm:w-2.5 bg-transparent border border-white/80 data-[active=true]:bg-white/95 rounded-full cursor-pointer ring-1 ring-black/10 transition-all"
                  />
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
