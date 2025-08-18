"use client";
import Image, { StaticImageData } from "next/image";
import { Button } from "../atoms/Button";
import { SubHeader } from "../atoms/SubHeader";

import TSGI1 from "@/assets/img/sp_tsgi1.jpg";
import TSGI2 from "@/assets/img/sp_tsgi2.jpg";
import ERP1 from "@/assets/img/sp_erp1.jpg";
import ERP2 from "@/assets/img/sp_erp2.jpg";
import BEGIN1 from "@/assets/img/sp_begin1.jpg";
import BEGIN2 from "@/assets/img/sp_bigin2.jpg";
import LTIF1 from "@/assets/img/sp_ltif1-2.jpg";

type PhotoCard = {
  heading: string;
  description: string;
  image1: string | StaticImageData;
  image2: string | StaticImageData;
}

const PHOTO_CARDS: PhotoCard[] = [
  {
    heading: 'Tech Startup Growth Initiative (TSGI)',
    description: 'GrowtEmpowering early-stage tech startups with the tools, mentorship, and capital to scale fast. TSGI fuels innovation, turning bold ideas into thriving, impactful businesses.h Initiative (TSGI)',
    image1: TSGI1,
    image2: TSGI2
  },
  {
    heading: 'Loveworld Trade & Investment Forum (LTIF)',
    description: 'A kingdom-driven platform connecting visionary entrepreneurs, investors, and global markets. LTIF advances strategic trade and investment for lasting impact across the Loveworld Nation.',
    image1: LTIF1,
    image2: LTIF1
  },
  {
    heading: 'Export Readiness Program (ERP)',
    description: 'Preparing businesses to compete and thrive in global markets with confidence. ERP equips you with the knowledge, strategy, and compliance needed for successful export.',
    image1: ERP1,
    image2: ERP2
  },
  {
    heading: 'Business Expansion & Growth Initiative (BEGIN)',
    description: 'Helping visionary entrepreneurs scale with strategy, structure, and speed. BEGIN unlocks new markets, funding opportunities, and sustainable growth pathways.',
    image1: BEGIN1,
    image2: BEGIN2
  }
]

export function StrategicPlatforms() {
  return (
    <section className="w-full py-16 text-white bg-weak-50">
      <SubHeader heading="Strategic Platforms" annotation="Impactful" cta={<Button className="bg-primary! text-white">Discover more opportunities</Button>} />
      <div className="w-full">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {PHOTO_CARDS.map((card) => (
            <div
              key={card.heading}
              className="group border relative border-neutral-200 overflow-hidden aspect-[4/7] isolate cursor-pointer"
              onMouseEnter={(e) => (e.currentTarget.dataset.active = "true")}
              onMouseLeave={(e) => (e.currentTarget.dataset.active = "false")}
              onTouchStart={(e) => {
                const el = e.currentTarget;
                el.dataset.active = `${el.dataset.active !== "true"}`;
              }}
            >
              <ImageFaderOnHover primary={card.image1} secondary={card.image2} alt={card.heading} />
              <div className="p-4 absolute bottom-0 left-0 right-0 min-h-1/5">
                <h4 className="font-medium absolute max-w-2/3 border-l-[3px] border-secondary pl-1.5 text-xl top-full -translate-y-[150%] transition-all ease-in-out duration-1500 group-hover:-top-1/2 group-hover:translate-y-full group-data-[active=true]:-top-1/2 group-data-[active=true]:translate-y-full">{card.heading}</h4>
                <div className="transition-all ease-in-out duration-1000 mt-4 opacity-0 group-hover:opacity-100 group-data-[active=true]:opacity-100">
                  <p className="text-sm mt-2">{card.description}</p>
                  <div className="mt-4">
                    <Button className="bg-transparent! text-white">Learn More</Button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

type ImageFaderOnHoverProps = {
  primary: string | StaticImageData;
  secondary: string | StaticImageData;
  alt?: string;
  className?: string;
  priority?: boolean;
};

export function ImageFaderOnHover({ primary, secondary, alt = "", className = "", priority = false }: ImageFaderOnHoverProps) {
  return (
    <div className="absolute inset-0 -z-10">
      <div className={`relative w-full h-full aspect-[4/7] ${className}`}>
        <Image
          src={primary}
          alt={alt}
          fill
          priority={priority}
          loading="eager"
          className="object-cover transition-opacity duration-1500 group-hover:opacity-0 group-data-[active=true]:opacity-0"
        />
        <Image
          src={secondary}
          alt={alt}
          fill
          loading="eager"
          className="object-cover absolute inset-0 transition-opacity duration-1500 opacity-0 group-hover:opacity-100 group-data-[active=true]:opacity-100"
        />
      </div>
    </div>
  );
}