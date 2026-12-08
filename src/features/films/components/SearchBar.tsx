interface SearchBarProps {
  value: string;
  onChange: (newValue: string) => void;
}

export default function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <search>
      <label htmlFor="film-search">Cari film atau sutradara</label>
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Contoh: Spirited Away, Miyazaki"
      />
    </search>
  );
}
