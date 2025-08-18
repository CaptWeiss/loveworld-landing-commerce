"use client";

import { useRef } from "react";
import { SubHeader } from "../atoms/SubHeader";
import { RiNewspaperLine, RiCalendarTodoLine, RiLightbulbFlashLine } from "react-icons/ri";
import { PublicationCard } from "../atoms/Card";
import ScrollerButtonGroup from "../atoms/Button/ScrollerButtonGroup";
import { PublicationPreview } from "./RecentPublications";

import MC_1 from "@/assets/img/mc_1.jpg";
import MC_2 from "@/assets/img/mc_2.jpg";
import MC_3 from "@/assets/img/mc_3.jpg";
import MC_4 from "@/assets/img/mc_4.jpg";

const PUBLICATIONS: PublicationPreview[] = [
  {
    id: 1,
    image: MC_1,
    title: 'Dept of Commerce partners with the World Economic Forum',
    category: 'POLICY BRIEF',
    href: '#',
    meta: {
      date: '12th February, 2024',
      readTime: '5 mins Read',
      abstract:
        'The Department unveils its continental expansion strategy through a high-level forum focused on cross-border trade and Christian entrepreneurship.',
    },
  },
  {
    id: 2,
    image: MC_2,
    title: 'Jamaican Startup get $300k funding from the Dept of Commerce',
    category: 'POLICY BRIEF',
    href: '#',
    meta: {
      date: '12th February, 2024',
      readTime: '5 mins Read',
      abstract:
        'The Department unveils its continental expansion strategy through a high-level forum focused on cross-border trade and Christian entrepreneurship.',
    },
  },
  {
    id: 3,
    image: MC_3,
    title: 'SnapIT, the Nigerian Startup exits the market',
    category: 'POLICY BRIEF',
    href: '#',
    meta: {
      date: '12th February, 2024',
      readTime: '5 mins Read',
      abstract:
        'The Department unveils its continental expansion strategy through a high-level forum focused on cross-border trade and Christian entrepreneurship.',
    },
  },
  {
    id: 4,
    image: MC_4,
    title: 'Donald Trump and other World Leaders commission the new HQ',
    category: 'POLICY BRIEF',
    href: '#',
    meta: {
      date: '12th February, 2024',
      readTime: '5 mins Read',
      abstract:
        'The Department unveils its continental expansion strategy through a high-level forum focused on cross-border trade and Christian entrepreneurship.',
    },
  },
];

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

        <div className="flex gap-6 w-full">
          <SideMenuBar />
          {PUBLICATIONS.map((pub) => (
            <div key={pub.id} className="w-[260px] flex-shrink-0">
              <PublicationCard
                imageClassName="aspect-[1.44/1] @max-[300px]:aspect-square"
                image={pub.image}
                linkLabel={pub.category}
                title={pub.title}
                abstract={pub.meta.abstract}
                date={pub.meta.date}
                readTime={pub.meta.readTime}
                href={pub.href}
              />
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
