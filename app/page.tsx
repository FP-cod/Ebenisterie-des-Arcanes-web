import Link from 'next/link';
import Image from 'next/image';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[var(--bg)] text-[var(--text)] flex flex-col items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 opacity-30">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[var(--bg)] to-[var(--bg)]" />
      </div>
      <div className="relative z-10 flex flex-col items-center text-center px-6">
        <Image
          src="/logo.jpg"
          alt="L'Ébénisterie des Arcanes"
          width={160}
          height={160}
          className="mb-12"
        />
        <p className="font-serif text-lg text-[var(--muted)] tracking-wide mb-16 max-w-md">
          Entrez si vous savez pourquoi vous êtes là
        </p>
        <Link
          href="/verification"
          className="group relative px-12 py-4 border border-[var(--border)] text-[var(--text)] uppercase tracking-[0.3em] text-sm transition-all duration-500 hover:border-[var(--accent)] hover:text-[var(--accent)]"
        >
          <span className="relative z-10">Entrer</span>
          <span className="absolute inset-0 bg-[var(--accent)] opacity-0 group-hover:opacity-10 transition-opacity duration-500" />
        </Link>
      </div>
      <footer className="absolute bottom-8 text-center w-full">
        <p className="text-xs text-[var(--muted)] tracking-widest uppercase">
          L'Ébénisterie des Arcanes
        </p>
      </footer>
    </main>
  );
}
