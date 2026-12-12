import { Link } from "@tanstack/react-router";

export default function PageNotFound() {
  return (
    <section className="max-w-xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
      <div className="bg-surface border border-border rounded-lg p-8 sm:p-10 text-center space-y-4">
        <p className="font-display text-4xl sm:text-5xl font-semibold tracking-tight text-accent">
          404
        </p>
        <h1 className="font-display text-2xl font-semibold text-ink">
          Halaman Tidak Ditemukan
        </h1>
        <p className="text-sm sm:text-base text-muted leading-relaxed">
          Maaf, halaman yang Anda cari tidak tersedia atau telah dipindahkan.
        </p>
        <div className="pt-2">
          <Link
            to="/"
            className="inline-flex items-center justify-center px-4 py-2 text-sm font-medium rounded-md bg-accent text-accent-ink transition-opacity duration-150 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
          >
            Kembali ke Katalog Utama
          </Link>
        </div>
      </div>
    </section>
  );
}
