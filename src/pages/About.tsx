export default function About() {
  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <header className="pb-6 mb-8 border-b border-border">
        <p className="text-xs font-medium uppercase tracking-wider text-muted mb-2">
          Tentang Proyek
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-ink">
          Tentang GhibliDB
        </h1>
        <p className="text-base sm:text-lg text-muted mt-2 max-w-prose leading-relaxed">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua.
        </p>
      </header>

      <div className="space-y-8">
        <section aria-labelledby="about-overview" className="space-y-3">
          <h2
            id="about-overview"
            className="font-display text-xl font-semibold text-ink"
          >
            Visi & Arsip Katalog
          </h2>
          <p className="text-sm sm:text-base text-ink/90 leading-relaxed max-w-prose">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
            ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
            aliquip ex ea commodo consequat.
          </p>
          <p className="text-sm sm:text-base text-ink/90 leading-relaxed max-w-prose">
            Duis aute irure dolor in reprehenderit in voluptate velit esse
            cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat
            cupidatat non proident, sunt in culpa qui officia deserunt mollit
            anim id est laborum.
          </p>
        </section>

        <section
          aria-labelledby="about-architecture"
          className="bg-surface border border-border rounded-lg p-5 sm:p-6 space-y-3"
        >
          <h2
            id="about-architecture"
            className="font-display text-xl font-semibold text-ink"
          >
            Sumber Data & Teknologi
          </h2>
          <p className="text-sm sm:text-base text-muted leading-relaxed max-w-prose">
            Curabitur pretium tincidunt lacus. Nulla gravida orci a odio. Nullam
            varius, turpis et commodo pharetra, est eros bibendum elit, nec
            luctus magna felis sollicitudin mauris. Integer in mauris eu nibh
            euismod gravida.
          </p>
        </section>
      </div>
    </article>
  );
}
