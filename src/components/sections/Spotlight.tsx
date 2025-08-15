import Section from "@/components/ui/Section";
import Chip from "@/components/ui/Chip";
import Button from "@/components/ui/Button";

export default function Spotlight() {
  return (
    <Section>
      <h3 className="text-xl font-semibold mb-4">Spotlight</h3>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 p-6 rounded-xl bg-surface ring-1 ring-[--color-border] shadow-sm">
          <div className="space-y-4">
            <Chip color="blue">Zoe Organics</Chip>
            <p className="text-gray-700 text-sm leading-relaxed">
              Zoe Organics, led by Sister Tolu Adesanya, has emerged as a standout SBO in the Faith &amp; Wellness sector, exporting organic skincare products to three countries. As part of the LW Export Readiness Program, Zoe Organics embodies excellence, innovation, and evangelism through enterprise.
            </p>
            <div className="flex gap-3">
              <Button variant="outline" size="sm">Learn more</Button>
              <Button size="sm">Registry</Button>
            </div>
          </div>
        </div>
        <div className="p-6 rounded-xl bg-[--color-navy-900] text-white shadow-sm">
          <div className="text-sm">July 20, 2025</div>
          <h4 className="mt-3 text-lg font-semibold">Reports and Studies</h4>
          <p className="mt-2 text-white/80 text-sm">Economic Annual Report 2025</p>
        </div>
      </div>
    </Section>
  );
}


