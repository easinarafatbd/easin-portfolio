import Image from "next/image";
import { me } from "@/content";

// Photos from work, as a bento: my portrait, the team large in the middle, two moments on the side.
// next-leaders-3.webp is left out because it is nearly the same group shot as next-leaders-2.
const photos = [
  {
    src: me.photo,
    alt: "Easin Arafat",
    pos: "object-[52%_30%]",
    cell: "row-span-2 md:col-start-1 md:row-start-1",
    sizes: "(min-width: 768px) 25vw, 50vw",
  },
  {
    src: "/images/team/next-leaders-2.webp",
    alt: "The Next Leaders team together",
    pos: "object-center",
    cell: "col-span-2 row-span-2 max-md:order-first md:col-start-2 md:row-start-1",
    sizes: "(min-width: 768px) 50vw, 100vw",
  },
  {
    src: "/images/team/next-leaders-1.webp",
    alt: "Easin with a teammate at Next Leaders",
    pos: "object-[50%_35%]",
    cell: "md:col-start-4 md:row-start-1",
    sizes: "(min-width: 768px) 25vw, 50vw",
  },
  {
    src: "/images/team/next-leaders-4.webp",
    alt: "A working session with the Next Leaders team",
    pos: "object-center",
    cell: "md:col-start-4 md:row-start-2",
    sizes: "(min-width: 768px) 25vw, 50vw",
  },
];

export function Gallery() {
  return (
    <section id="gallery" className="py-24 md:py-32" aria-labelledby="gallery-title">
      <div className="wrap">
        <div className="mb-10 flex flex-col gap-3 md:mb-12 md:flex-row md:items-end md:justify-between">
          <h2 id="gallery-title" className="h-sec">
            With the Next Leaders team
          </h2>
          <p className="text-muted">The people I build and ship with, in Dhaka.</p>
        </div>
        <div className="grid auto-rows-[170px] grid-cols-2 gap-3 sm:auto-rows-[220px] md:grid-cols-4 md:gap-4 lg:auto-rows-[250px]">
          {photos.map((p) => (
            <div key={p.src} className={`lift group relative overflow-hidden rounded-[24px] bg-surface ${p.cell}`}>
              <Image src={p.src} alt={p.alt} fill sizes={p.sizes} className={`zoom object-cover ${p.pos}`} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
