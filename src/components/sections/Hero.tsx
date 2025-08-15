import Image from "next/image";
import Button from "@/components/ui/Button";
import Section from "@/components/ui/Section";

export default function Hero() {
	return (
		<Section container={false} className="relative pt-24">
			<div className="absolute inset-0 -z-10">
				<Image
					src="/figma/img_3.jpg"
					alt="Hero background"
					fill
					priority
					className="object-cover"
				/>
				<div className="absolute inset-0 bg-[#0e1033]/60" />
			</div>
			<div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 text-white py-28">
				<div className="max-w-2xl">
					<div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-sm backdrop-blur">
						Loveworld Department of Commerce
					</div>
					<h1 className="mt-4 display-hero">
						We are at the forefront of driving economic growth in the Loveworld Nation
					</h1>
					<p className="mt-4 subheading text-white/80 max-w-xl">
						Building an economic ecosystem that is as boundless as it is strategic.
					</p>
					<div className="mt-8 flex gap-3">
						<Button size="lg">Learn more</Button>
						<Button size="lg" variant="ghost" className="text-white border-white/20">
							Explore programs
						</Button>
					</div>
				</div>
			</div>
		</Section>
	);
}


