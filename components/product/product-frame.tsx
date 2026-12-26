import Image from "next/image";
import type { ProductImage } from "@/lib/catalog/types";

interface Props {
  image: ProductImage;
  alt: string;
  sizes: string;
  eager?: boolean;
  preload?: boolean;
  className?: string;
}

/**
 * Every product photo sits in the same square on the same mist backdrop. Plain white
 * photos blend into it like cut-outs; photos with their own scene are mounted inside an
 * even border.
 */
export function ProductFrame({ image, alt, sizes, eager, preload, className = "" }: Props) {
  return (
    <div className={`relative aspect-square overflow-hidden rounded-2xl bg-mist ${className}`}>
      <div
        className={
          image.whiteBackground ? "absolute inset-[7%]" : "absolute inset-[4.5%] overflow-hidden rounded-xl"
        }
      >
        <Image
          src={image.src}
          alt={alt}
          fill
          sizes={sizes}
          loading={eager || preload ? "eager" : undefined}
          preload={preload}
          fetchPriority={preload ? "high" : undefined}
          className={image.whiteBackground ? "object-contain mix-blend-multiply brightness-[1.03]" : "object-cover"}
        />
      </div>
    </div>
  );
}
