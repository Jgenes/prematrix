import Image from "next/image";
import { Brand } from "@/types/brand";
import brandsData from "./brandsData";

/**
 * Client proof strip — light-grey band directly under the hero.
 * All logos are transparent PNG/SVG at a uniform display height.
 */
const Brands = () => {
  return (
    <section
      aria-label="Organisations we have worked with"
      className="border-b border-silver/50 bg-mist py-10 antialiased dark:border-white/10 dark:bg-white/[0.03]"
    >
      <div className="container max-w-[1200px]">
        <p className="mb-7 text-center text-[11px] font-bold uppercase tracking-[0.22em] text-body-color dark:text-body-color-dark">
          Trusted across mining, security &amp; enterprise in Tanzania
        </p>
        <ul className="flex flex-wrap items-center justify-center gap-x-10 gap-y-7 sm:gap-x-14">
          {brandsData.map((brand) => (
            <SingleBrand key={brand.id} brand={brand} />
          ))}
        </ul>
      </div>
    </section>
  );
};

const SingleBrand = ({ brand }: { brand: Brand }) => {
  const { image, name, sector } = brand;

  return (
    <li className="group flex flex-col items-center" title={`${name} — ${sector}`}>
      <Image
        src={image}
        alt={`${name} logo`}
        width={150}
        height={56}
        className="h-11 w-auto max-w-[150px] object-contain opacity-70 grayscale transition-all duration-300 group-hover:opacity-100 group-hover:grayscale-0 sm:h-12"
      />
      <span className="sr-only">
        {name} — {sector}
      </span>
    </li>
  );
};

export default Brands;
