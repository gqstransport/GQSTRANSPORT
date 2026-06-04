import Image from "next/image";
import { getPlaceholderSrc, type PlaceholderImageId } from "@/lib/placeholder-images";
import { cn } from "@/lib/cn";

type Props = {
  id: PlaceholderImageId;
  alt: string;
  className?: string;
  fill?: boolean;
  sizes?: string;
  priority?: boolean;
};

export function PlaceholderImage({ id, alt, className = "", fill, sizes, priority }: Props) {
  const src = getPlaceholderSrc(id);

  if (fill) {
    return (
      <Image
        src={src}
        alt={alt}
        fill
        className={cn("object-cover", className)}
        sizes={sizes ?? "(max-width: 768px) 100vw, 50vw"}
        priority={priority}
      />
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={1200}
      height={800}
      className={cn("h-full w-full object-cover", className)}
      sizes={sizes}
      priority={priority}
    />
  );
}
