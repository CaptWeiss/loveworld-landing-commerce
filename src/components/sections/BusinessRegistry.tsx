import Image, { StaticImageData } from "next/image";
import { SubHeader } from "../atoms/SubHeader";

import BR_IMG1 from "@/assets/img/br_img1.png";
import BR_IMG2 from "@/assets/img/br_img2.png";
import BR_IMG3 from "@/assets/img/br_img3.png";
import BR_IMG4 from "@/assets/img/br_img4.png";

type PhotoCard = {
  heading: string;
  image1: string | StaticImageData;
}

const PHOTO_CARDS: PhotoCard[] = [
  {
    heading: 'Business Directory & Registration',
    image1: BR_IMG1,
  },
  {
    heading: 'SBO Collaboration & Business Support',
    image1: BR_IMG2,
  },
  {
    heading: 'Business Matching & Procurement Hub',
    image1: BR_IMG3,
  },
  {
    heading: 'Business Intelligence',
    image1: BR_IMG4,
  }
]

export function BusinessRegistry() {
  return (
    <section className="w-full py-16 text-white">
      <SubHeader heading="Loveworld Business Registry" annotation="Explore" />
      <div className="max-w-[1200px] mx-auto px-6 ">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PHOTO_CARDS.map((card) => (
            <div key={card.heading} className="border relative border-neutral-200 overflow-hidden aspect-[28/37] rounded-[17px] isolate">
              <ImageFaderOnHover primary={card.image1} alt={card.heading} />
              <div className="p-4 absolute bottom-0 left-0 right-0 min-h-1/5">
                <h4 className="font-bold absolute max-w-[70.4%] text-xl top-full -translate-y-[150%]">{card.heading}</h4>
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
  alt?: string;
  className?: string;
  priority?: boolean;
};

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