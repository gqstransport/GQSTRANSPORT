import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { type PlaceholderImageId } from "@/lib/placeholder-images";
import { Reveal } from "@/components/ui/motion-reveal";

type Item = { id: PlaceholderImageId; alt: string };

type Props = {
  items: Item[];
  columns?: 2 | 3 | 4;
};

export function ImageStrip({ items, columns = 3 }: Props) {
  const grid =
    columns === 4
      ? "grid-cols-2 md:grid-cols-4"
      : columns === 2
        ? "grid-cols-1 sm:grid-cols-2"
        : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3";

  return (
    <Reveal direction="up">
      <div className={`grid ${grid} gap-4`}>
        {items.map((item) => (
          <div
            key={item.id}
            className="relative aspect-4/3 overflow-hidden rounded-sm border border-border bg-gray-100 shadow-md"
          >
            <PlaceholderImage id={item.id} alt={item.alt} fill />
          </div>
        ))}
      </div>
    </Reveal>
  );
}
