import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import type { PlaceholderImageId } from "@/lib/placeholder-images";

type Props = {
  id: PlaceholderImageId;
  className?: string;
};

/** Full-width decorative image band between sections. */
export function ImageBanner({ id, className = "" }: Props) {
  return (
    <div className={`relative w-full aspect-21/6 min-h-[140px] overflow-hidden ${className}`}>
      <PlaceholderImage id={id} alt="" fill sizes="100vw" />
      <div className="absolute inset-0 bg-primary/40" />
    </div>
  );
}
