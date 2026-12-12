import { Link, type ErrorComponentProps } from "@tanstack/react-router";

export default function ErrorPage({ error, reset }: ErrorComponentProps) {
  const errorMessage =
    error instanceof Error
      ? error.message
      : "Terjadi gangguan yang tidak terduga saat memuat data.";

  return (
    <section className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
      <div
        role="alert"
        className="bg-surface border border-border rounded-lg p-6 sm:p-8 space-y-5"
      >
        <div className="space-y-2">
          <p className="text-xs font-medium uppercase tracking-wider text-muted">
            Terjadi Kesalahan
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-ink">
            Gagal Memuat Halaman
          </h1>
          <p className="text-sm text-muted leading-relaxed">
            {errorMessage}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => reset()}
            className="px-4 py-2 text-sm font-medium rounded-md bg-accent text-accent-ink cursor-pointer transition-opacity duration-150 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
          >
            Coba Lagi
          </button>
          <Link
            to="/"
            className="px-4 py-2 text-sm font-medium rounded-md bg-canvas text-ink border border-border transition-colors duration-150 hover:bg-surface-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            Kembali ke Beranda
          </Link>
        </div>
      </div>
    </section>
  );
}
