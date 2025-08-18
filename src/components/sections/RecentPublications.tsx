import { StaticImageData } from "next/image";
import { SubHeader } from "../atoms/SubHeader";
import { Button } from "../atoms/Button";
import { PublicationCard } from "../atoms/Card";

import RP_1 from "@/assets/img/rp_1.png";
import RP_2 from "@/assets/img/rp_2.jpg";
import RP_3 from "@/assets/img/rp_3.jpg";
import RP_4 from "@/assets/img/rp_4.png";
import RP_5 from "@/assets/img/rp_5.jpg";

export type PublicationPreview = {
  id: number;
  image: string | StaticImageData;
  title: string;
  category: string;
  href: string;
  meta: {
    date: string;
    readTime: string;
    abstract: string;
  }
}

const PUBLICATIONS: PublicationPreview[] = [
  {
    id: 1,
    image: RP_1,
    title: 'Loveworld Trade & Investment Forum Set  to Launch in Accra',
    category: 'White paper',
    href: '#',
    meta: {
      date: '12th February, 2024',
      readTime: '5 mins Read',
      abstract: 'The Department unveils its continental expansion strategy through a high-level forum focused on cross-border trade and Christian entrepreneurship.',
    }
  },
  {
    id: 2,
    image: RP_2,
    title: 'Market Protocols for Sovereign Church Trade Ecosystems',
    category: 'Policy Brief',
    href: '#',
    meta: {
      date: '12th February, 2024',
      readTime: '5 mins Read',
      abstract: 'The Department unveils its continental expansion strategy through a high-level forum focused on cross-border trade and Christian entrepreneurship.',
    }
  },
  {
    id: 3,
    image: RP_3,
    title: 'SBOs in Loveworld: Growth Patterns & Globalization Potential',
    category: 'Research Insight',
    href: '#',
    meta: {
      date: '12th February, 2024',
      readTime: '5 mins Read',
      abstract: 'The Department unveils its continental expansion strategy through a high-level forum focused on cross-border trade and Christian entrepreneurship.',
    }
  },
  {
    id: 4,
    image: RP_4,
    title: 'SBOs in Loveworld: Growth Patterns & Globalization Potential',
    category: 'Research Insight',
    href: '#',
    meta: {
      date: '12th February, 2024',
      readTime: '5 mins Read',
      abstract: 'The Department unveils its continental expansion strategy through a high-level forum focused on cross-border trade and Christian entrepreneurship.',
    }
  },
  {
    id: 5,
    image: RP_5,
    title: 'Market Protocols for Sovereign Church Trade Ecosystems',
    category: 'Policy Brief',
    href: '#',
    meta: {
      date: '12th February, 2024',
      readTime: '5 mins Read',
      abstract: 'The Department unveils its continental expansion strategy through a high-level forum focused on cross-border trade and Christian entrepreneurship.',
    }
  }
]

export function RecentPublications() {
  return (
    <section className="w-full py-16 text-white bg-weak-50">
      <SubHeader heading="Recent Publications" cta={<Button className="bg-primary! text-white">See All Publications</Button>} />
      <div className="max-w-[1200px] mx-auto px-6 flex gap-8 flex-col md:flex-row">
        <div className="w-full">
          <PublicationCard
            image={PUBLICATIONS[0].image}
            linkLabel={PUBLICATIONS[0].category}
            title={PUBLICATIONS[0].title}
            abstract={PUBLICATIONS[0].meta.abstract}
            date={PUBLICATIONS[0].meta.date}
            readTime={PUBLICATIONS[0].meta.readTime}
            href={PUBLICATIONS[0].href}
          />
        </div>
        <div className="grid grid-cols-2 gap-5 w-full">
          {PUBLICATIONS.filter((card) => card.id !== 1).map((card) => (
            <PublicationCard
              key={card.id}
              image={card.image}
              linkLabel={card.category}
              title={card.title}
              abstract={card.meta.abstract}
              date={card.meta.date}
              readTime={card.meta.readTime}
              href={card.href}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
