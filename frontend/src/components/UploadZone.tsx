import { useState, useRef } from "react";
import type { DragEvent, ChangeEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, AlertCircle, X, CloudUpload } from "lucide-react";

interface FileState {
  file: File;
  progress: number;
  status: "pending" | "uploading" | "done" | "error";
  error?: string;
}

interface Props {
  onUpload: (file: File, onProgress: (pct: number) => void) => Promise<unknown>;
}

const ALLOWED = ["image/", "video/", "application/", "text/"];
const MAX_SIZE_BYTES = 10 * 1024 * 1024;
const isAllowed = (mime: string) => ALLOWED.some((p) => mime.startsWith(p));

async function compressImage(file: File): Promise<File> {
  if (!file.type.startsWith("image/")) return file;
  if (file.size <= MAX_SIZE_BYTES) return file; // already under 10MB, no compression needed
  return new Promise((resolve) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      URL.revokeObjectURL(url);
      const MAX_DIM = 4000;
      let { width, height } = img;
      if (width > MAX_DIM || height > MAX_DIM) {
        if (width > height) { height = Math.round((height * MAX_DIM) / width); width = MAX_DIM; }
        else { width = Math.round((width * MAX_DIM) / height); height = MAX_DIM; }
      }
      const canvas = document.createElement("canvas");
      canvas.width = width; canvas.height = height;
      canvas.getContext("2d")!.drawImage(img, 0, 0, width, height);
      const tryCompress = (quality: number) => {
        canvas.toBlob((blob) => {
          if (!blob) { resolve(file); return; }
          if (blob.size > MAX_SIZE_BYTES && quality > 0.5) tryCompress(quality - 0.1);
          else resolve(new File([blob], file.name, { type: "image/jpeg", lastModified: Date.now() }));
        }, "image/jpeg", quality);
      };
      tryCompress(0.92);
    };
    img.onerror = () => { URL.revokeObjectURL(url); resolve(file); };
    img.src = url;
  });
}

export default function UploadZone({ onUpload }: Props) {
  const [dragging, setDragging] = useState(false);
  const [files, setFiles] = useState<FileState[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  const addFiles = (incoming: File[]) => {
    const next: FileState[] = incoming.map((file) => {
      if (!isAllowed(file.type))
        return { file, progress: 0, status: "error" as const, error: `File type not allowed` };
      if (!file.type.startsWith("image/") && file.size > MAX_SIZE_BYTES)
        return { file, progress: 0, status: "error" as const, error: `Too large (max 10MB for videos/docs)` };
      return { file, progress: 0, status: "pending" as const };
    });
    setFiles((prev) => [...prev, ...next]);
    next.filter((f) => f.status === "pending").forEach((f) => startUpload(f.file));
  };

  const startUpload = async (file: File) => {
    setFiles((prev) => prev.map((f) => (f.file === file ? { ...f, status: "uploading" } : f)));
    try {
      const fileToUpload = file.type.startsWith("image/") ? await compressImage(file) : file;
      await onUpload(fileToUpload, (pct) => {
        setFiles((prev) => prev.map((f) => (f.file === file ? { ...f, progress: pct } : f)));
      });
      setFiles((prev) => prev.map((f) => (f.file === file ? { ...f, status: "done", progress: 100 } : f)));
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Upload failed";
      setFiles((prev) => prev.map((f) => (f.file === file ? { ...f, status: "error", error: msg } : f)));
    }
  };

  const onDragOver = (e: DragEvent) => { e.preventDefault(); setDragging(true); };
  const onDragLeave = () => setDragging(false);
  const onDrop = (e: DragEvent) => { e.preventDefault(); setDragging(false); addFiles(Array.from(e.dataTransfer.files)); };
  const onFileChange = (e: ChangeEvent<HTMLInputElement>) => { if (e.target.files) addFiles(Array.from(e.target.files)); };
  const removeFile = (file: File) => setFiles((prev) => prev.filter((f) => f.file !== file));

  return (
    <div className="w-full space-y-3">
      <motion.div
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
        onDrop={onDrop}
        onClick={() => inputRef.current?.click()}
        animate={{ scale: dragging ? 1.02 : 1 }}
        className="relative rounded-2xl p-8 flex flex-col items-center gap-3 cursor-pointer transition-all"
        style={{
          background: dragging ? "rgba(201,168,76,0.1)" : "rgba(74,14,26,0.4)",
          border: `2px dashed ${dragging ? "#C9A84C" : "rgba(201,168,76,0.3)"}`,
        }}
      >
        <motion.div animate={{ y: dragging ? -4 : 0 }} transition={{ type: "spring", stiffness: 300 }}>
          <CloudUpload size={36} style={{ color: dragging ? "#C9A84C" : "rgba(201,168,76,0.5)" }} />
        </motion.div>
        <p className="text-sm text-center" style={{ color: "rgba(240,208,128,0.8)" }}>
          {dragging ? "🌸 Drop your memories here" : "Drag & drop or click to browse"}
        </p>
        <p className="text-xs" style={{ color: "rgba(201,168,76,0.4)" }}>
          Images auto-compressed · Videos & Docs up to 10MB
        </p>
        <input ref={inputRef} type="file" multiple className="hidden" onChange={onFileChange} />
      </motion.div>

      <AnimatePresence>
        {files.map(({ file, progress, status, error }) => (
          <motion.div
            key={file.name + file.size}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="rounded-xl px-4 py-3 flex items-center gap-3"
            style={{ background: "rgba(74,14,26,0.6)", border: "1px solid rgba(201,168,76,0.2)" }}
          >
            <div className="flex-1 min-w-0">
              <p className="text-xs truncate" style={{ color: "#F0D080" }}>{file.name}</p>
              {status === "error" ? (
                <p className="text-xs text-red-400 flex items-center gap-1 mt-0.5">
                  <AlertCircle size={11} /> {error}
                </p>
              ) : (
                <div className="mt-1.5 h-1 rounded-full overflow-hidden" style={{ background: "rgba(201,168,76,0.15)" }}>
                  <motion.div
                    className="h-full rounded-full gold-gradient"
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
              )}
            </div>
            {status === "done" && <CheckCircle size={16} className="text-green-400 shrink-0" />}
            {status === "error" && <AlertCircle size={16} className="text-red-400 shrink-0" />}
            <button onClick={() => removeFile(file)} style={{ color: "rgba(201,168,76,0.4)" }} className="hover:text-yellow-300 shrink-0">
              <X size={14} />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
