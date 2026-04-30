import { Search } from "lucide-react";

interface Props {
  value: string;
  onChange: (v: string) => void;
}

export default function SearchBar({ value, onChange }: Props) {
  return (
    <div className="relative flex items-center">
      <Search size={15} className="absolute left-3 pointer-events-none" style={{ color: "rgba(201,168,76,0.6)" }} />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search memories..."
        className="pl-9 pr-4 py-2 rounded-full text-sm focus:outline-none w-44 md:w-56 transition-all"
        style={{
          background: "rgba(74,14,26,0.7)",
          border: "1px solid rgba(201,168,76,0.3)",
          color: "#F0D080",
        }}
      />
    </div>
  );
}
