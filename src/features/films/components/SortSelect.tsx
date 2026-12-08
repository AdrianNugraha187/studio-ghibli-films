import type { SortOption } from "../../../routes";

interface SortSelectProps {
  value: SortOption;
  onChange: (newSort: SortOption) => void;
}

export default function SortSelect({ value, onChange }: SortSelectProps) {
  return (
    <div>
      <label htmlFor="film-sort">Urutkan berdasarkan: </label>
      <select
        id="film-sort"
        value={value}
        onChange={(e) => onChange(e.target.value as SortOption)}
      >
        <option value="default">Default</option>
        <option value="newest">Tahun Rilis Terbaru</option>
        <option value="highest_score">Skor Rotten Tomatoes Tertinggi</option>
      </select>
    </div>
  );
}
