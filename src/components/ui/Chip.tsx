import React from "react";
import clsx from "clsx";

type ChipProps = React.HTMLAttributes<HTMLSpanElement> & {
  color?: "blue" | "gray" | "amber";
};

export function Chip({ className, color = "gray", ...props }: ChipProps) {
  const colorStyles =
    color === "blue"
      ? "bg-blue-600/10 text-blue-700 border-blue-600/20"
      : color === "amber"
      ? "bg-amber-500/10 text-amber-700 border-amber-500/20"
      : "bg-gray-500/10 text-gray-700 border-gray-500/20";

  return (
    <span
      className={clsx(
        "inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium",
        colorStyles,
        className
      )}
      {...props}
    />
  );
}

export default Chip;


