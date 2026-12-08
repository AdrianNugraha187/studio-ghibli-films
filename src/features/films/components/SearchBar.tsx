interface SearchBarProps {
  value: string;
  onChange: (newValue: string) => void;
}

export default function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <search className="flex-1 min-w-0">
      <label
        htmlFor="film-search"
        className="block text-xs font-medium uppercase tracking-wider text-muted mb-1.5"
      >
        Cari film atau sutradara
      </label>
      <div className="relative">
        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          className="w-4 h-4 text-muted pointer-events-none absolute left-3 top-1/2 -translate-y-1/2"
        >
          <circle cx="8.5" cy="8.5" r="5.5" />
          <path d="M12.5 12.5 17 17" strokeLinecap="round" />
        </svg>
        <input
          id="film-search"
          type="search"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Contoh: Spirited Away, Miyazaki"
          className="w-full pl-9 pr-3 py-2 text-sm bg-canvas text-ink placeholder:text-muted/75 border border-border rounded-md transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent"
        />
      </div>
    </search>
  );
}
