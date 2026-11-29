import Image from "next/image";

type LogoProps = {
  /** Height of the mark in px */
  height?: number;
  /** "light" = for dark backgrounds (white wordmark), "dark" = for light backgrounds */
  variant?: "light" | "dark";
  className?: string;
  priority?: boolean;
};

/**
 * PrimeMatrix logo lockup: PMT ring-and-swoosh mark + "PrimeMatrix Tanzania" wordmark.
 * Mark files are SVG masters traced from the original logo artwork.
 */
const Logo = ({ height = 40, variant = "dark", className = "" }: LogoProps) => {
  const mark = variant === "light" ? "/images/logo/mark-dark.svg" : "/images/logo/mark.svg";
  const wordmarkColor = variant === "light" ? "text-white" : "text-charcoal";
  const subColor = variant === "light" ? "text-silver" : "text-body-color";

  return (
    <span className={`flex items-center gap-2.5 ${className}`} aria-label="PrimeMatrix Tanzania">
      <Image
        src={mark}
        alt=""
        aria-hidden="true"
        width={Math.round((height * 578) / 432)}
        height={height}
        className="block"
        unoptimized
        priority={false}
      />
      <span className="flex flex-col leading-none">
        <span
          className={`font-bold tracking-tight ${wordmarkColor}`}
          style={{ fontSize: Math.round(height * 0.46) }}
        >
          PrimeMatrix
        </span>
        <span
          className={`font-semibold uppercase ${subColor}`}
          style={{
            fontSize: Math.round(height * 0.24),
            letterSpacing: "0.28em",
            marginTop: Math.max(2, Math.round(height * 0.08)),
          }}
        >
          Tanzania
        </span>
      </span>
    </span>
  );
};

export default Logo;
