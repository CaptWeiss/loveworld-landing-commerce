import { Worldmap } from "@/assets/svg/worldmap";
import Image from "next/image";

import Stephanie from "@/assets/img/StephanieOforka.png";

export function MissionQuote() {
  return (
    <section className="w-full px-6 py-16 relative isolate min-h-[660px] flex items-start justify-center">
      <Worldmap className="absolute inset-0 -z-10" />
      <div className="flex gap-8 max-w-[1200px] h-full">
        <div className="flex flex-col items-start grow shrink-0 self-stretch">
          <div className="flex gap-2 w-[206px] h-[50px] p-2 justify-start items-center text-xs rounded-full bg-weak-50 mb-10">
            <span className="bg-primary px-4 py-[10px] rounded-full text-white">Our Mission</span>
            <span className="ml-auto mr-4">Our Vision</span>
          </div>
          <p className="text-3xl text-strong-950 max-w-[521px] font-medium">
            <svg width="28" height="25" viewBox="0 0 28 25" fill="none" xmlns="http://www.w3.org/2000/svg" className="mb-3">
              <path d="M0 -0.00390625H10.4596L9.08611 24.5075H1.37348L0 -0.00390625ZM17.2213 -0.00390625H27.6809L26.3074 24.5075H18.5948L17.2213 -0.00390625Z" fill="#D1D1D1" />
            </svg>

            To establish dominion and global influence through strategic commerce, driving unprecedented prosperity and economic empowerment across the nations—advancing the mission and impact of the Loveworld Nation.
          </p>
          <div className="border-l-2 border-l-secondary pl-4 mt-auto">
            <h3 className="font-medium text-base text-strong-950">Stephanie Oforka</h3>
            <p className="text-sub-600 text-sm italic">Head of Commerce, Loveworld Inc</p>
          </div>
        </div>
        <figure>
          <Image src={Stephanie} alt="Report" className="w-full h-full object-cover rounded-[15px] border border-white" />
        </figure>
      </div>
    </section>
  );
}
