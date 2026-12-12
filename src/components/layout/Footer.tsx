export default function Footer() {
  return (
    <div className="bg-surface border-t border-border transition-colors duration-150">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted">
        <p className="font-medium text-ink/85">
          GhibliDB — Arsip Katalog Film Studio Ghibli
        </p>
        <p>
          Data film bersumber dari{" "}
          <a
            href="https://ghibliapi.vercel.app"
            target="_blank"
            rel="noreferrer"
            className="text-accent hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
          >
            Studio Ghibli API
          </a>
        </p>
      </div>
    </div>
  );
}
