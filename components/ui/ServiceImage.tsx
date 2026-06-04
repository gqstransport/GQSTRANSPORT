"use client";

import { useState } from "react";
import { CmsImage } from "@/components/ui/CmsImage";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import type { PlaceholderImageId } from "@/lib/placeholder-images";
import { cn } from "@/lib/cn";

type Props = {
  src?: string | null;
  fallbackId: PlaceholderImageId;
  alt: string;
  className?: string;
  fill?: boolean;
  sizes?: string;
  priority?: boolean;
};

const GENERIC_FALLBACKS = ["founder_operations", "image_1.jpeg"];

function shouldUsePlaceholder(src?: string | null): boolean {
  if (!src || src.trim() === "") return true;
  return GENERIC_FALLBACKS.some((key) => src.includes(key));
}

/** CMS/local image with branded placeholder fallback. */
export function ServiceImage({ src, fallbackId, alt, className, fill, sizes, priority }: Props) {
  const [loadFailed, setLoadFailed] = useState(false);

  if (shouldUsePlaceholder(src) || loadFailed) {
    return (
      <PlaceholderImage
        id={fallbackId}
        alt={alt}
        fill={fill}
        className={className}
        sizes={sizes}
        priority={priority}
      />
    );
  }

  const resolvedSrc = src ?? undefined;

  if (fill) {
    return (
      <CmsImage
        src={resolvedSrc}
        alt={alt}
        fill
        className={cn("object-cover", className)}
        sizes={sizes}
        priority={priority}
      />
    );
  }

  return (
    <CmsImage
      src={resolvedSrc}
      alt={alt}
      className={cn("h-full w-full object-cover", className)}
      sizes={sizes}
      priority={priority}
    />
  );
}

/** Local asset path with placeholder on missing file (client-side). */
export function AssetImage({
  src,
  fallbackId,
  alt,
  className,
  fill,
  sizes,
  priority,
}: {
  src: string;
  fallbackId: PlaceholderImageId;
  alt: string;
  className?: string;
  fill?: boolean;
  sizes?: string;
  priority?: boolean;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <PlaceholderImage
        id={fallbackId}
        alt={alt}
        fill={fill}
        className={className}
        sizes={sizes}
        priority={priority}
      />
    );
  }

  if (fill) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src}
        alt={alt}
        onError={() => setFailed(true)}
        className={cn("absolute inset-0 h-full w-full object-cover", className)}
      />
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt={alt} onError={() => setFailed(true)} className={className} />
  );
}
