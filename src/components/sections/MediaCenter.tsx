"use client";

import { useRef } from "react";
import Image, { StaticImageData } from "next/image";
import { SubHeader } from "../atoms/SubHeader";
import { RiNewspaperLine, RiCalendarTodoLine, RiLightbulbFlashLine } from "react-icons/ri";

import ET_BG from "@/assets/img/et_bg.png";
import ET1 from "@/assets/img/et1.png";
import ET2 from "@/assets/img/et2.png";
import ET3 from "@/assets/img/et3.png";
import ScrollerButtonGroup from "../atoms/Button/ScrollerButtonGroup";

type PhotoCard = {
  heading: string;
  image1: string | StaticImageData;
}

type ImageFaderOnHoverProps = {
  primary: string | StaticImageData;
  alt?: string;
  className?: string;
  priority?: boolean;
};

const PHOTO_CARDS: PhotoCard[] = [
  {
    heading: 'Online Marketplace',
    image1: ET1,
  },
  {
    heading: 'Business Registry',
    image1: ET2,
  },
  {
    heading: 'Market Intelligence Hub',
    image1: ET3,
  },
  {
    heading: 'Business Boost Campaign',
    image1: ET_BG,
  }
]

export function MediaCenter() {
  const scrollerRef = useRef<HTMLDivElement | null>(null);

  const CARD_WIDTH_PX = 600;
  const GAP_PX = 20;
  const scrollByOneCard = (direction: "prev" | "next") => {
    const delta = (CARD_WIDTH_PX + GAP_PX) * (direction === "next" ? 1 : -1);
    scrollerRef.current?.scrollBy({ left: delta, behavior: "smooth" });
  };

  return (
    <section className="w-full py-16 text-white">
      <SubHeader heading="Media Center" cta={<ScrollerButtonGroup scrollByOneCard={scrollByOneCard} />} />
      <div ref={scrollerRef} className="max-w-[1200px] w-full mx-auto px-6 overflow-x-auto overflow-y-visible scrollbar-hide">

        <div className="flex gap-5 w-full ">
          <SideMenuBar />
          {PHOTO_CARDS.map((card) => (
            <div key={card.heading} className="border relative border-neutral-200 overflow-hidden aspect-[28/37] w-[300px] rounded-[17px] isolate flex-shrink-0">
              <ImageFaderOnHover primary={card.image1} alt={card.heading} />
              <div className="p-4 absolute bottom-0 left-0 right-0 min-h-1/5">
                <h4 className="font-bold absolute max-w-[70.4%] border-l-[3px] border-secondary pl-1.5 text-xl top-full -translate-y-[150%]">{card.heading}</h4>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SideMenuBar() {
  return (
    <nav className="flex flex-col justify-start items-start px-6 h-[397px]! text-strong-950 gap-3">
      <button type="button" className="flex flex-col w-[74px] bg-secondary/15 text-secondary border border-soft-200 aspect-square shrink-0 rounded-[2px] justify-center items-center gap-2">
        <RiNewspaperLine />
        <p>News</p>
      </button>
      <button type="button" className="flex flex-col w-[74px] border border-soft-200 aspect-square shrink-0 rounded-[2px] justify-center items-center gap-2">
        <RiCalendarTodoLine />
        <p>Events</p>
      </button>
      <button type="button" className="flex flex-col w-[74px] border border-soft-200 aspect-square shrink-0 rounded-[2px] justify-center items-center gap-2">
        <RiLightbulbFlashLine />
        <p className="text-sm">Initiatives</p>
      </button>
    </nav>
  )
}


export function ImageFaderOnHover({ primary, alt = "", className = "", priority = false }: ImageFaderOnHoverProps) {
  return (
    <div className="absolute inset-0 -z-10">
      <div className={`relative w-full h-full aspect-[4/7] ${className}`}>
        <Image
          src={primary}
          alt={alt}
          fill
          priority={priority}
          loading="eager"
          className="object-cover transition-opacity duration-1500 group-hover:opacity-0"
        />
      </div>
    </div>
  );
}