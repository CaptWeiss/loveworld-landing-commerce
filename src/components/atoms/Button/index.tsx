import { MdArrowOutward } from "react-icons/md";
export function Button({ children, className, ...props }: React.ComponentPropsWithoutRef<"button">) {
  return (
    <button className={`px-4 py-[10px] bg-white text-primary rounded-4xl border border-soft-200 text-sm flex items-center gap-2 ${className}`} {...props}>
      {children}
      <MdArrowOutward />
    </button>
  );
}