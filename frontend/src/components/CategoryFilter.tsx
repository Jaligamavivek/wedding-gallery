import { motion } from "framer-motion";
import type { MediaCategory } from "../types/media";

type FilterValue = MediaCategory | "all";

const TABS: { label: string; value: FilterValue; icon: string }[] = [
  { label: "All", value: "all", icon: "✨" },
  { label: "Photos", value: "photo", icon: "📸" },
  { label: "Videos", value: "video", icon: "🎬" },
  { label: "Docs", value: "document", icon: "📜" },
];

interface Props {
  active: FilterValue;
  onChange: (v: FilterValue) => void;
}

export default function CategoryFilter({ active, onChange }: Props) {
  return (
    <div className="flex gap-1 p-1 rounded-full w-fit"
      style={{ background: "rgba(74,14,26,0.8)", border: "1px solid rgba(201,168,76,0.3)" }}>
      {TABS.map((tab) => (
        <button
          key={tab.value}
          onClick={() => onChange(tab.value)}
          className="relative px-3 py-1.5 text-xs font-medium rounded-full transition-colors z-10 flex items-center gap-1"
          style={{ color: active === tab.value ? "#1A0A0E" : "rgba(240,208,128,0.7)" }}
        >
          {active === tab.value && (
            <motion.span
              layoutId="active-tab"
              className="absolute inset-0 rounded-full -z-10 gold-gradient"
              transition={{ type: "spring", stiffness: 400, damping: 30 }}
            />
          )}
          <span>{tab.icon}</span>
          {tab.label}
        </button>
      ))}
    </div>
  );
}
