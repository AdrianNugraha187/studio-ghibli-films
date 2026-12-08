import type { SortOption } from "../../../routes";

interface SortSelectProps {
  value: SortOption;
  onChange: (newSort: SortOption) => void;
}

export default function SortSelect({ value, onChange }: SortSelectProps) {
  return (
    <div className="sm:w-64 shrink-0">
      <label
        htmlFor="film-sort"
        className="block text-xs font-medium uppercase tracking-wider text-muted mb-1.5"
      >
        Urutkan berdasarkan:
      </label>
      <select
        id="film-sort"
        value={value}
        onChange={(e) => onChange(e.target.value as SortOption)}
        className="w-full px-3 py-2 text-sm bg-canvas text-ink border border-border rounded-md cursor-pointer transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent"
      >
        <option value="default">Default</option>
        <option value="newest">Tahun Rilis Terbaru</option>
        <option value="highest_score">Skor Rotten Tomatoes Tertinggi</option>
      </select>
    </div>
  );
}
