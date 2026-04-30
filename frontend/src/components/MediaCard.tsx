import { useState } from "react";
import { motion } from "framer-motion";
import { Eye, Film, FileText, Trash2 } from "lucide-react";
import type { MediaItem } from "../types/media";

interface Props {
  item: MediaItem;
  onClick: () => void;
  onDelete: () => void;
}

const categoryColors = {
  photo: { bg: "linear-gradient(135deg, #4A0E1A, #7B1C2E)", icon: "rgba(240,208,128,0.7)" },
  video: { bg: "linear-gradient(135deg, #1A0A2E, #2E1A4A)", icon: "rgba(180,140,255,0.8)" },
  document: { bg: "linear-gradient(135deg, #0A1A2E, #1A2E4A)", icon: "rgba(100,180,255,0.8)" },
};

export default function MediaCard({ item, onClick, onDelete }: Props) {
  const [loaded, setLoaded] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const colors = categoryColors[item.category];

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="masonry-item group relative rounded-2xl overflow-hidden cursor-pointer"
      style={{
        border: "1px solid rgba(201,168,76,0.3)",
        boxShadow: "0 4px 20px rgba(0,0,0,0.6), inset 0 1px 0 rgba(201,168,76,0.1)",
      }}
      onClick={onClick}
      whileHover={{
        scale: 1.02,
        boxShadow: "0 12px 40px rgba(0,0,0,0.7), 0 0 0 2px rgba(201,168,76,0.6), 0 0 20px rgba(201,168,76,0.2)",
      }}
      transition={{ duration: 0.2 }}
    >
      {/* Skeleton shimmer */}
      {!loaded && item.category === "photo" && (
        <div className="absolute inset-0 animate-pulse"
          style={{ background: "linear-gradient(135deg, rgba(74,14,26,0.9), rgba(201,168,76,0.05), rgba(74,14,26,0.9))" }} />
      )}

      {item.category === "video" ? (
        <div className="w-full aspect-video flex flex-col items-center justify-center gap-2"
          style={{ background: colors.bg }}>
          <div className="w-14 h-14 rounded-full flex items-center justify-center"
            style={{ background: "rgba(255,255,255,0.1)", border: "2px solid rgba(180,140,255,0.5)" }}>
            <Film size={28} style={{ color: colors.icon }} />
          </div>
          <span className="text-xs" style={{ color: "rgba(180,140,255,0.6)" }}>Video</span>
        </div>
      ) : item.category === "document" ? (
        <div className="w-full h-44 flex flex-col items-center justify-center gap-2"
          style={{ background: colors.bg }}>
          <div className="w-14 h-14 rounded-full flex items-center justify-center"
            style={{ background: "rgba(255,255,255,0.1)", border: "2px solid rgba(100,180,255,0.5)" }}>
            <FileText size={28} style={{ color: colors.icon }} />
          </div>
          <span className="text-xs" style={{ color: "rgba(100,180,255,0.6)" }}>Document</span>
        </div>
      ) : (
        <img
          src={item.thumbnailUrl}
          alt={item.name}
          loading="lazy"
          onLoad={() => setLoaded(true)}
          className={`w-full object-cover transition-opacity duration-500 ${loaded ? "opacity-100" : "opacity-0"}`}
        />
      )}

      {/* Hover overlay — rich maroon gold */}
      <motion.div
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1 }}
        className="absolute inset-0 flex flex-col justify-end p-3 gap-1"
        style={{ background: "linear-gradient(to top, rgba(26,10,14,0.97) 0%, rgba(74,14,26,0.7) 40%, transparent 100%)" }}
      >
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1 min-w-0">
            {item.category === "video" ? <Film size={13} style={{ color: "#C9A84C" }} />
              : item.category === "document" ? <FileText size={13} style={{ color: "#C9A84C" }} />
              : <Eye size={13} style={{ color: "#C9A84C" }} />}
            <span className="text-xs font-medium truncate" style={{ color: "#F0D080" }}>{item.name}</span>
          </div>
          {confirmDelete ? (
            <div className="flex items-center gap-1 shrink-0">
              <button onClick={(e) => { e.stopPropagation(); onDelete(); }}
                className="text-xs px-2 py-0.5 rounded-full bg-red-600 text-white hover:bg-red-700">Yes</button>
              <button onClick={(e) => { e.stopPropagation(); setConfirmDelete(false); }}
                className="text-xs px-2 py-0.5 rounded-full text-gray-300"
                style={{ background: "rgba(255,255,255,0.1)" }}>No</button>
            </div>
          ) : (
            <button onClick={(e) => { e.stopPropagation(); setConfirmDelete(true); }}
              className="shrink-0 p-1 rounded-full hover:bg-red-600/80 transition-colors"
              style={{ color: "rgba(255,100,100,0.8)" }} title="Delete">
              <Trash2 size={13} />
            </button>
          )}
        </div>
        <span className="text-xs" style={{ color: "rgba(201,168,76,0.5)" }}>
          {new Date(item.uploadedAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
        </span>
      </motion.div>

      {/* Top-right gold corner */}
      <div className="absolute top-0 right-0 w-8 h-8"
        style={{ background: "linear-gradient(225deg, rgba(201,168,76,0.5) 0%, transparent 60%)" }} />
      {/* Bottom-left accent */}
      <div className="absolute bottom-0 left-0 w-6 h-6"
        style={{ background: "linear-gradient(45deg, rgba(232,117,26,0.3) 0%, transparent 60%)" }} />
    </motion.div>
  );
}
