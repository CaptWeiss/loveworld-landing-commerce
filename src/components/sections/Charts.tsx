import Section from "@/components/ui/Section";

function Bar({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex items-center gap-3">
      <div className="w-28 text-xs text-gray-600">{label}</div>
      <div className="h-2 bg-gray-100 rounded-full flex-1">
        <div className="h-2 bg-blue-600 rounded-full" style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}

export default function Charts() {
  const data = [
    { label: "China", value: 95 },
    { label: "Saudi Arabia", value: 80 },
    { label: "India", value: 70 },
    { label: "United States", value: 60 },
    { label: "Iraq", value: 45 },
  ];

  return (
    <Section>
      <h3 className="text-xl font-semibold">Loveworld Commerce Global Chart</h3>
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="p-6 rounded-xl bg-white ring-1 ring-black/5">
          <h4 className="font-medium">GDP Growth</h4>
          <div className="mt-6 grid grid-cols-5 gap-4 items-end h-44">
            {[1, 1.6, 1.7, 1.55, 1.5].map((v, i) => (
              <div key={i} className="space-y-2">
                <div className="bg-blue-600 w-full rounded" style={{ height: `${v * 80}px` }} />
                <div className="text-xs text-gray-500 text-center">{2017 + i}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="p-6 rounded-xl bg-white ring-1 ring-black/5">
          <h4 className="font-medium">Strategic Business Alliances — 2020 Outlook</h4>
          <div className="mt-6 space-y-3">
            {data.map((d) => (
              <Bar key={d.label} value={d.value} label={d.label} />
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}


