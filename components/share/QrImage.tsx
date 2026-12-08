import { cn } from "@/lib/utils";

/** Build-time QR (scripts/generate-qr.mjs). Never animated; always dark-on-light on a white
 *  plate so it scans in dark mode too. The SVG already contains a 4-module quiet zone. */
export const QR_SVG = "/qr/portfolio-qr.svg";
export const QR_PNG = "/qr/portfolio-qr.png";

export function QrImage({ size, alt, className }: { size: number; alt: string; className?: string }) {
  return (
    <span
      className={cn("inline-flex shrink-0 rounded-control bg-white p-1.5 ring-1 ring-border", className)}
      style={{ width: size + 12, height: size + 12 }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- static SVG, explicit size, no optimisation needed */}
      <img
        src={QR_SVG}
        width={size}
        height={size}
        alt={alt}
        decoding="async"
        draggable={false}
        className="block size-full [image-rendering:pixelated]"
      />
    </span>
  );
}
