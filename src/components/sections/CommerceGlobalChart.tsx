import Image from "next/image";

import Chart1 from "@/assets/img/chart1.png";
import Chart2 from "@/assets/img/chart2.png";
import { Button } from "../atoms/Button";

export function CommerceGlobalChart() {
  return (
    <section className="w-full px-6 py-16 relative isolate min-h-[660px] flex items-start justify-center">
      <div>
        <h3 className="text-[1.625rem] font-medium text-strong-950 max-w-96 mb-6">Loveworld <br />Commerce Global Chart
          <Button>View Open Data</Button>
        </h3>
        <div className="flex gap-8 max-w-[1200px] h-full">
          <Image src={Chart1} alt="Report" />
          <Image src={Chart2} alt="Report" />
        </div>
      </div>
    </section>
  );
}
