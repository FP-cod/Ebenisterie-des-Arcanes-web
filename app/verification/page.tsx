import Link from 'next/link';
import Image from 'next/image';

export default function VerificationPage() {
  return (
    <main className="min-h-screen bg-[var(--bg)] text-[var(--text)] flex flex-col items-center justify-center relative">
      <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-lg">
        <Image
          src="/logo.jpg"
          alt="L'Ébénisterie des Arcanes"
          width={100}
          height={100}
          className="mb-10 opacity-80"
        />
        <h1 className="font-serif text-3xl tracking-wide mb-6">Vérification d'âge</h1>
        <p className="text-[var(--muted)] leading-relaxed mb-4">
          Ce site contient du contenu réservé aux adultes de dix-huit ans et plus.
        </p>
        <p className="text-[var(--muted)] leading-relaxed mb-12">
          En entrant, vous confirmez avoir l'âge légal requis dans votre juridiction.
        </p>
        <div className="flex flex-col sm:flex-row gap-6 w-full sm:w-auto">
          <Link
            href="/catalogue"
            className="px-10 py-4 border border-[var(--accent)] text-[var(--accent)] uppercase tracking-[0.3em] text-sm transition-all duration-500 hover:bg-[var(--accent)] hover:text-[var(--bg)]"
          >
            J'ai 18 ans ou plus
          </Link>
          <a
            href="https://www.google.com"
            className="px-10 py-4 border border-[var(--border)] text-[var(--muted)] uppercase tracking-[0.3em] text-sm transition-all duration-500 hover:border-[var(--muted)] hover:text-[var(--text)]"
          >
            Quitter
          </a>
        </div>
      </div>
    </main>
  );
}
