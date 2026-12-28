export default function Legend({
  color,
  label,
  outlined = false,
}: {
  color: string;
  label: string;
  outlined?: boolean;
}) {
  return (
    <span className="flex items-center gap-1.5">
      <span
        className={`size-2 rounded-[2px] ${outlined ? "border border-[#817d98]" : ""}`}
        style={{ backgroundColor: color }}
      />
      {label}
    </span>
  );
}
