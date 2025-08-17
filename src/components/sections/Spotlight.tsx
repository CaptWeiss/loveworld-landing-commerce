import { Worldmap } from "@/assets/svg/worldmap";
import ReportImg from "@/assets/img/reportnstudies.png";
import Image from "next/image";
import { Button } from "../atoms/Button";

export function Spotlight() {
  return (
    <section className="w-full px-6 py-16 relative isolate min-h-[518px] flex items-center justify-center bg-weak-50">
      <Worldmap className="absolute inset-0 -z-10" />
      <div className="flex flex-col w-full max-w-[1200px]">
        <div className="flex justify-between items-start">
          <div className="flex flex-col gap-6">
            <div>
              <h3 className="font-medium text-[1.75rem] text-strong-950">Spotlight</h3>
              <p className="text-base text-sub-600 max-w-[549px]">
                Zoe Organics, led by Sister Tolu Adesanya, has emerged as a standout SBO in the Faith & Wellness sector, exporting organic skincare products to three countries. As part of the LW Export Readiness Program, Zoe Organics embodies excellence, innovation, and evangelism through enterprise.
              </p>
            </div>
            <div className="flex gap-4">
              <RankCard badge="The Loveworld" rank={1} subtitle="Effect of Taxation on Incentives to Invest Index" />
              <RankCard badge="The Loveworld" rank={9} rankSuffix="th" subtitle="Strength of Investor Protection Index" />
            </div>
          </div>
          <div className="bg-primary rounded-md p-[7px]">
            <Image src={ReportImg} alt="Report" className="w-full h-full object-cover border border-white" />
          </div>
        </div>
        <div className="flex gap-4 mt-10">
          <Button className="bg-secondary! text-white">Learn more</Button>
          <Button className="bg-primary! text-white">Registry</Button>
        </div>
      </div>
    </section>
  );
}

export type RankCardProps = {
  badge: string;
  rank: number;
  rankSuffix?: string;
  titlePrefix?: string;
  subtitle: string;
};

export function RankCard({ badge, rank, rankSuffix = "st", titlePrefix = "RANKED", subtitle }: RankCardProps) {
  return (
    <div className="w-full max-w-[330px] p-5 rounded-lg bg-[#F5F7FA] border border-[#E1E4EA] flex flex-col gap-5">
      <div>
        <span className="inline-flex items-center rounded-[36px] bg-white text-sub-600 text-xs font-medium px-3 py-2 border border-soft-200">
          {badge}
        </span>
      </div>
      <div>
        <h3 className="text-strong-950 font-medium tracking-tight text-2xl leading-[1.1]">
          <span className="mr-1">{titlePrefix}</span>
          <span>{rank}</span>
          <sup className="text-[0.75rem] ml-1">{rankSuffix}</sup>
        </h3>
        <p className="text-sub-600 text-sm leading-relaxed max-w-[300px]">{subtitle}</p>
      </div>
    </div>
  );
}