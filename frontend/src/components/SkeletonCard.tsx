export default function SkeletonCard({ height = 200 }: { height?: number }) {
  return (
    <div
      className="masonry-item rounded-2xl overflow-hidden animate-pulse"
      style={{ height, background: "linear-gradient(135deg, rgba(74,14,26,0.8), rgba(201,168,76,0.05))", border: "1px solid rgba(201,168,76,0.15)" }}
    />
  );
}
