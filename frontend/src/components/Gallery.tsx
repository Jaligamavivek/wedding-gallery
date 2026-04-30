import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import type { MediaItem } from "../types/media";
import MediaCard from "./MediaCard";
import SkeletonCard from "./SkeletonCard";
import FullscreenModal from "./FullscreenModal";

interface Props {
  items: MediaItem[];
  isLoading: boolean;
  onDelete: (id: string) => void;
}

const SKELETON_HEIGHTS = [200, 280, 160, 240, 200, 300, 180, 220];

export default function Gallery({ items, isLoading, onDelete }: Props) {
  const [selected, setSelected] = useState<MediaItem | null>(null);

  if (isLoading) {
    return (
      <div className="masonry">
        {SKELETON_HEIGHTS.map((h, i) => (
          <SkeletonCard key={i} height={h} />
        ))}
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 gap-4">
        <span className="text-6xl opacity-40">🪷</span>
        <p className="text-lg font-semibold" style={{ color: "rgba(201,168,76,0.7)", fontFamily: "Playfair Display, serif" }}>
          No memories found
        </p>
        <p className="text-sm" style={{ color: "rgba(201,168,76,0.4)" }}>
          Upload your first photo to begin your gallery
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="masonry">
        <AnimatePresence>
          {items.map((item) => (
            <MediaCard key={item._id} item={item} onClick={() => setSelected(item)} onDelete={() => onDelete(item._id)} />
          ))}
        </AnimatePresence>
      </div>
      <FullscreenModal item={selected} onClose={() => setSelected(null)} />
    </>
  );
}
