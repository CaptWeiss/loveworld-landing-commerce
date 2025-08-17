import content from "@/content/content.json";

export function MissionQuote() {
  return (
    <section className="w-full px-6 py-16 bg-neutral-50">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-semibold mb-4">{content.mission.heading}</h2>
        <p className="text-lg leading-relaxed">{content.mission.statement}</p>
        <p className="mt-4 text-neutral-600">
          <span className="font-medium">{content.mission.person}</span> — {content.mission.role}
        </p>
      </div>
    </section>
  );
}
