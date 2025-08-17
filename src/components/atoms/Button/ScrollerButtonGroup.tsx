import { IoArrowBackSharp, IoArrowForwardSharp } from "react-icons/io5";

export default function ScrollerButtonGroup({ scrollByOneCard }: { scrollByOneCard: (direction: "prev" | "next") => void }) {
  return (
    <div className="inline-flex justify-end gap-2">
      <button
        type="button"
        aria-label="Scroll left"
        className="aspect-square w-10 text-neutral-900 p-2 border-[1.5px] border-soft-200 rounded-full flex justify-center items-center cursor-pointer"
        onClick={() => scrollByOneCard("prev")}
      >
        <IoArrowBackSharp />
      </button>
      <button
        type="button"
        aria-label="Scroll right"
        className="aspect-square w-10 text-neutral-900 p-2 border-[1.5px] border-soft-200 rounded-full flex justify-center items-center cursor-pointer"
        onClick={() => scrollByOneCard("next")}
      >
        <IoArrowForwardSharp />
      </button>
    </div>
  )
}