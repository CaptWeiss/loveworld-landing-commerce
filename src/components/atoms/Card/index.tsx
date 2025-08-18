import Image, { StaticImageData } from "next/image";
import { MdArrowOutward } from "react-icons/md";

type PublicationCardProps = {
  image: string | StaticImageData;
  linkLabel: string;
  title: string;
  abstract: string;
  date: string;
  readTime: string;
  href?: string;
  imageClassName?: string;
};

export function PublicationCard({ image, linkLabel, title, abstract, date, readTime, href = "#", imageClassName = '' }: PublicationCardProps) {
  return (
    <article className="@container overflow-hidden bg-transparent text-strong-950 h-full">
      <div className=" flex flex-col h-full gap-6 @max-[300px]:gap-4">
        <figure className={`relative aspect-[1.44/1] @max-[300px]:aspect-[16/9] rounded-2xl ${imageClassName}`}>
          <Image src={image} alt={title} fill className="object-cover @max-2xs:rounded-lg rounded-2xl" />
        </figure>

        <a href={href} className="py-4 flex flex-col relative justify-start gap-4 flex-1">
          <p className="text-[0.8125rem] tracking-wide uppercase font-normal inline-flex items-center justify-between w-full text-secondary">
            <span>{linkLabel}</span>
            <MdArrowOutward className="aria-hidden" />
          </p>

          <h3 className="font-medium text-2xl leading-snug @max-[300px]:font-normal @max-[300px]:text-lg">
            {title}
          </h3>

          <p className="text-base text-sub-600 leading-relaxed @max-[300px]:hidden">
            {abstract}
          </p>

          <footer className="flex items-center gap-3 text-[12px] text-sub-600 mt-auto">
            <time>{date}</time>
            <span aria-hidden className="w-1 h-1 rounded-full bg-soft-400 inline-block" />
            <small>{readTime}</small>
          </footer>
        </a>
      </div>
    </article>
  );
}