import { useState } from "react";
import { useMedia } from "../hooks/useMedia";
import Gallery from "../components/Gallery";
import CategoryFilter from "../components/CategoryFilter";
import UploadZone from "../components/UploadZone";
import { combineFilters } from "../utils/filterMedia";
import type { MediaCategory } from "../types/media";
import GaneshaLogo from "../components/GaneshaLogo";

interface Props {}

export default function GalleryPage({}: Props) {
  const { items, isLoading, uploadFile, deleteItem } = useMedia();
  const [category, setCategory] = useState<MediaCategory | "all">("all");

  const filtered = combineFilters(items, "", category);

  return (
    <div className="min-h-screen pt-16 flex flex-col lg:flex-row"
      style={{ background: "#000000" }}>

      {/* Decorative top border */}
      <div className="fixed top-15 left-0 right-0 h-0.5 z-40"
        style={{ background: "linear-gradient(90deg, transparent, #C9A84C, #F0D080, #E8751A, #C9A84C, transparent)", top: "3.75rem" }} />

      {/* Left panel — Upload */}
      <aside className="lg:w-80 xl:w-96 shrink-0 relative"
        style={{ background: "linear-gradient(180deg, #2A0A12 0%, #1A0A0E 100%)", borderRight: "1px solid rgba(201,168,76,0.3)" }}>

        {/* Decorative side pattern */}
        <div className="absolute inset-0 opacity-5 pointer-events-none"
          style={{ backgroundImage: "repeating-linear-gradient(45deg, #C9A84C 0px, #C9A84C 1px, transparent 1px, transparent 20px)" }} />

        <div className="sticky top-16 p-5 flex flex-col gap-4 max-h-[calc(100vh-4rem)] overflow-y-auto relative z-10">
          {/* Panel header with Ganesha */}
          <div className="text-center py-4 rounded-2xl relative overflow-hidden"
            style={{ background: "linear-gradient(135deg, rgba(123,28,46,0.6), rgba(74,14,26,0.8))", border: "1px solid rgba(201,168,76,0.4)" }}>
            {/* Corner ornaments */}
            <div className="absolute top-1 left-1 text-yellow-600/40 text-lg">✦</div>
            <div className="absolute top-1 right-1 text-yellow-600/40 text-lg">✦</div>
            <div className="absolute bottom-1 left-1 text-yellow-600/40 text-lg">✦</div>
            <div className="absolute bottom-1 right-1 text-yellow-600/40 text-lg">✦</div>

            <div className="flex justify-center mb-2">
              <GaneshaLogo size={56} id="sidebar-ganesha" />
            </div>
            <h2 className="text-base font-bold mb-0.5" style={{ fontFamily: 'Playfair Display, serif', color: "#F0D080" }}>
              Upload Memories
            </h2>
            <p style={{ color: "rgba(201,168,76,0.5)", fontSize: "11px" }}>अपनी यादें अपलोड करें</p>
          </div>

          <UploadZone onUpload={uploadFile} />

          {/* Decorative bottom */}
          <div className="text-center py-2">
            <div className="ornament-divider text-yellow-700/40 text-xs">✦ ✦ ✦</div>
            <p className="text-xs mt-2" style={{ color: "rgba(201,168,76,0.3)" }}>Photo Gallery</p>
          </div>
        </div>
      </aside>

      {/* Right panel — Gallery */}
      <main className="flex-1 flex flex-col min-w-0 relative">
        {/* Decorative background pattern */}
        <div className="absolute inset-0 opacity-3 pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(circle at 20% 20%, rgba(201,168,76,0.08) 0%, transparent 40%), radial-gradient(circle at 80% 80%, rgba(123,28,46,0.1) 0%, transparent 40%)",
          }} />

        {/* Gallery header */}
        <div className="relative z-10 px-5 pt-5 pb-4"
          style={{ borderBottom: "1px solid rgba(201,168,76,0.2)", background: "linear-gradient(90deg, rgba(74,14,26,0.4), transparent)" }}>

          {/* Decorative header band */}
          <div className="absolute top-0 left-0 right-0 h-0.5"
            style={{ background: "linear-gradient(90deg, #C9A84C, #E8751A, #C9A84C)" }} />

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              {/* Ornamental icon */}
              <div className="w-10 h-10 rounded-full flex items-center justify-center text-xl"
                style={{ background: "linear-gradient(135deg, #7B1C2E, #C9A84C)", boxShadow: "0 0 12px rgba(201,168,76,0.4)" }}>
                🪷
              </div>
              <div>
                <h1 className="text-xl font-bold" style={{ fontFamily: 'Playfair Display, serif', color: "#F0D080" }}>
                  Gallery
                </h1>
                <p style={{ color: "rgba(201,168,76,0.5)", fontSize: "11px" }}>
                  {filtered.length} memories · Photo Gallery
                </p>
              </div>
            </div>
            <CategoryFilter active={category} onChange={setCategory} />
          </div>
        </div>

        {/* Gallery content */}
        <div className="flex-1 p-5 relative z-10" style={{ background: "#000000" }}>
          <Gallery items={filtered} isLoading={isLoading} onDelete={deleteItem} />
        </div>

        {/* Bottom decorative strip */}
        <div className="h-1 w-full"
          style={{ background: "linear-gradient(90deg, transparent, #C9A84C, #E8751A, #C9A84C, transparent)" }} />
      </main>
    </div>
  );
}
