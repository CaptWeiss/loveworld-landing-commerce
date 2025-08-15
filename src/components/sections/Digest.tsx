import Image from "next/image";
import Section from "@/components/ui/Section";
import Button from "@/components/ui/Button";

export default function Digest() {
  return (
    <Section>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        <div className="relative h-72 rounded-2xl overflow-hidden">
          <Image
            fill
            className="object-cover"
            src="/figma/img_8.jpg"
            alt="Digest"
          />
        </div>
        <div>
          <h3 className="text-2xl font-semibold">Strategic Insights for the Faith-Based Entrepreneur</h3>
          <ul className="mt-4 space-y-2 text-sm text-gray-700">
            <li>5 Regulatory Trends SBOs Must Know Before Q4</li>
            <li>Zonal Procurement Pipeline: What’s Coming & Where to Bid</li>
            <li>Prophetic Markets: Interpreting the Times for Economic Positioning</li>
            <li>Funding Kingdom Ventures: What’s Available & How to Apply</li>
            <li>Spiritual Growth aligned with commercial success</li>
          </ul>
          <div className="mt-6 flex gap-3">
            <Button>Download Full Digest</Button>
            <Button variant="outline">Subscribe to Monthly Digest</Button>
          </div>
        </div>
      </div>
    </Section>
  );
}


