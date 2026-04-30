import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Download, Film, FileText, Calendar, Tag } from "lucide-react";
import type { MediaItem } from "../types/media";

interface Props {
  item: MediaItem | null;
  onClose: () => void;
}

async function downloadFile(url: string, fileName: string) {
  try {
    const response = await fetch(url);
    const blob = await response.blob();
    const objectUrl = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = objectUrl;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(objectUrl);
  } catch {
    // Fallback: open in new tab if fetch fails (e.g. CORS)
    window.open(url, "_blank");
  }
}

export default function FullscreenModal({ item, onClose }: Props) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          key="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ backdropFilter: "blur(16px)", backgroundColor: "rgba(0,0,0,0.75)" }}
          onClick={onClose}
        >
          <motion.div
            key="modal-content"
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.85, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="relative rounded-2xl overflow-hidden max-w-4xl w-full max-h-[90vh] flex flex-col"
            style={{ background: "linear-gradient(160deg, #1A0A0E, #2A1018)", border: "1px solid rgba(201,168,76,0.4)", boxShadow: "0 24px 80px rgba(0,0,0,0.8), 0 0 0 1px rgba(201,168,76,0.2)" }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top bar: close + download */}
            <div className="absolute top-3 right-3 z-10 flex items-center gap-2">
              {(item.category === "photo" || item.category === "video") && (
                <button
                  onClick={() => downloadFile(item.previewUrl, item.name)}
                  className="p-2 rounded-full transition-colors"
                  style={{ background: "rgba(26,10,14,0.8)", border: "1px solid rgba(201,168,76,0.4)", color: "#F0D080" }}
                  title="Download"
                >
                  <Download size={18} />
                </button>
              )}
              <button
                onClick={onClose}
                className="p-2 rounded-full transition-colors"
                style={{ background: "rgba(26,10,14,0.8)", border: "1px solid rgba(201,168,76,0.3)", color: "#F0D080" }}
                title="Close"
              >
                <X size={18} />
              </button>
            </div>

            {/* Media */}
            <div className="flex-1 overflow-hidden flex items-center justify-center bg-black/30 min-h-0">
              {item.category === "photo" && (
                <img
                  src={item.previewUrl}
                  alt={item.name}
                  className="max-w-full max-h-[65vh] object-contain"
                />
              )}
              {item.category === "video" && (
                <iframe
                  src={item.previewUrl}
                  title={item.name}
                  allow="autoplay"
                  className="w-full aspect-video"
                  allowFullScreen
                />
              )}
              {item.category === "document" && (
                <div className="flex flex-col items-center gap-4 py-12 text-gray-300">
                  <FileText size={64} className="text-blue-400" />
                  <p className="text-lg font-medium">{item.name}</p>
                  <a
                    href={item.previewUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 px-4 py-2 bg-purple-600 rounded-full text-white text-sm hover:bg-purple-700 transition-colors"
                  >
                    <Download size={16} /> Open File
                  </a>
                </div>
              )}
            </div>

            {/* Metadata */}
            <div className="p-4 flex flex-wrap gap-4 text-sm" style={{ borderTop: "1px solid rgba(201,168,76,0.2)" }}>
              <span className="font-semibold truncate max-w-xs" style={{ color: "#F0D080", fontFamily: "Playfair Display, serif" }}>{item.name}</span>
              <span className="flex items-center gap-1" style={{ color: "rgba(201,168,76,0.6)" }}>
                <Calendar size={14} />
                {new Date(item.uploadedAt).toLocaleString()}
              </span>
              <span className="flex items-center gap-1" style={{ color: "rgba(201,168,76,0.6)" }}>
                <Tag size={14} />
                {item.mimeType}
              </span>
              {item.category === "video" && (
                <span className="flex items-center gap-1" style={{ color: "#C9A84C" }}>
                  <Film size={14} /> Video
                </span>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
