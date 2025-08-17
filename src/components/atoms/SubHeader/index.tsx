export function SubHeader(props: { heading: string, annotation?: string, cta?: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between max-w-[1200px] mx-auto px-6 mb-10">
      <h3 className="text-[1.375rem] font-medium text-strong-950"><span aria-hidden={!props.annotation} className="text-soft-400 aria-hidden:hidden mr-2">{props.annotation}</span>{props.heading}</h3>
      {props.cta}
    </div>
  );
}