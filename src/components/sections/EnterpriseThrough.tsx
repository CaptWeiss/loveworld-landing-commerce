"use client";

import { useRef } from "react";
import Image, { StaticImageData } from "next/image";
import { SubHeader } from "../atoms/SubHeader";

import ET_BG from "@/assets/img/et_bg.png";
import ET1 from "@/assets/img/et1.png";
import ET2 from "@/assets/img/et2.png";
import ET3 from "@/assets/img/et3.png";
import BR_IMG4 from "@/assets/img/br_img4.png";
import { Button } from "../atoms/Button";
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
    image1: BR_IMG4,
  }
]

export function EnterpriseThrough() {
  const scrollerRef = useRef<HTMLDivElement | null>(null);

  const CARD_WIDTH_PX = 600;
  const GAP_PX = 20;
  const scrollByOneCard = (direction: "prev" | "next") => {
    const delta = (CARD_WIDTH_PX + GAP_PX) * (direction === "next" ? 1 : -1);
    scrollerRef.current?.scrollBy({ left: delta, behavior: "smooth" });
  };

  return (
    <section className="w-full py-16 text-white">
      <SubHeader heading="enterprise through" annotation="Empowering" cta={<ScrollerButtonGroup scrollByOneCard={scrollByOneCard} />} />
      <div ref={scrollerRef} className="max-w-[1200px] w-full mx-auto px-6 overflow-x-auto overflow-y-visible scrollbar-hide">

        <div className="flex gap-5 w-full ">
          <ProgramCard />
          {PHOTO_CARDS.map((card) => (
            <div key={card.heading} className="border relative border-neutral-200 overflow-hidden aspect-[28/37] w-[300px] rounded-[17px] isolate flex-shrink-0">
              <ImageFaderOnHover primary={card.image1} alt={card.heading} />
              <div className="p-4 absolute bottom-0 left-0 right-0 min-h-1/5">
                <h4 className="font-bold absolute max-w-[90%] border-l-[3px] border-secondary pl-1.5 text-xl top-full -translate-y-[150%]">{card.heading}</h4>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProgramCard() {
  return (
    <article className="relative overflow-hidden flex flex-col justify-around items-start aspect-square flex-shrink-0 w-[397px] p-6 bg-[#5354a7] rounded-[17px]">
      <Image
        src={ET_BG}
        alt=""
        fill
        priority={false}
        className="object-cover opacity-20 mix-blend-overlay select-none pointer-events-none"
      />
      <div className="relative z-10 flex flex-col justify-around items-start h-full">
        <h4 className="text-secondary text-xl font-medium border-l-[3px] border-secondary pl-1.5">Loveworld Programs</h4>
        <p className="text-base font-normal leading-normal text-white">Zoe Organics, led by Sister Tolu Adesanya, has emerged as a standout SBO in the Faith & Wellness sector, exporting organic skincare products to three countries. As part of the LW Export Readiness Program, Zoe Organics embodies excellence, innovation, and evangelism through enterprise.</p>
        <Button>Learn More</Button>
      </div>
    </article>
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