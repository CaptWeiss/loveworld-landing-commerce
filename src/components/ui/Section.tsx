import React from "react";
import clsx from "clsx";

type SectionProps = React.PropsWithChildren<{
  className?: string;
  as?: React.ElementType;
  id?: string;
  container?: boolean;
}>;

export function Section({
  className,
  as: Tag = "section",
  id,
  container = true,
  children,
}: SectionProps) {
  return (
    <Tag id={id} className={clsx("w-full py-16 md:py-24", className)}>
      {container ? (
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">{children}</div>
      ) : (
        children
      )}
    </Tag>
  );
}

export default Section;


