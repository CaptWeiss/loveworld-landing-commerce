import Image from "next/image";
import { IoIosCheckmarkCircleOutline } from "react-icons/io";

import PastorChris from "@/assets/img/PastorChris.png";
import { Button } from "../atoms/Button";

const DIGEST_BULLETS = [
  "5 Regulatory Trends SBOs Must Know Before Q4",
  "Zonal Procurement Pipeline: What’s Coming & Where to Bid",
  "Prophetic Markets: Interpreting the Times for Economic Positioning",
  "Funding Kingdom Ventures: What’s Available & How to Apply",
  "Spiritual Growth aligned with commercial success",
  "Raising funds in sub-saharan Africa"
]

export function StrategicInsight() {
  return (
    <section className="w-full px-6 py-16 relative isolate min-h-[660px] flex items-start justify-center bg-weak-50">
      <div className="flex gap-8 max-w-[1200px] h-full flex-row-reverse">
        <div className="flex flex-col items-start grow shrink-0 self-stretch">
          <h3 className="text-[1.625rem] font-medium text-strong-950 max-w-96 mb-6">Strategic Insights for the Faith-Based Entrepreneur</h3>
          <div>
            <p>
              This Month’s Digest:
            </p>
            <ul className="flex flex-col gap-2">
              {DIGEST_BULLETS.map((bullet) => (
                <li key={bullet} className="inline-flex items-center gap-2">
                  <IoIosCheckmarkCircleOutline className="text-primary-light" />
                  <p>{bullet}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex gap-4 mt-6">
            <Button className="bg-primary! text-white">Download Full Digest</Button>
            <Button className="bg-secondary! text-white">Subscribe to Monthly Digest</Button>
          </div>
          <div className="border-l-2 border-l-secondary pl-4 mt-auto max-w-[500px]">
            <p className="text-sub-600 text-sm italic">Curated monthly by the Department of Commerce to guide strategic action, spiritual foresight, and growth.</p>
          </div>
        </div>
        <figure>
          <Image src={PastorChris} alt="Report" className="w-full h-full object-cover rounded-[15px] border border-white" />
        </figure>
      </div>
    </section>
  );
}
