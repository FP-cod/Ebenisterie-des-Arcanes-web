import Link from 'next/link';
import Image from 'next/image';

export default function AdminLoginPage() {
  return (
    <main className="min-h-screen bg-[var(--bg)] text-[var(--text)] flex flex-col items-center justify-center">
      <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-md">
        <Image
          src="/logo.jpg"
          alt="L'Ébénisterie des Arcanes"
          width={80}
          height={80}
          className="mb-10 opacity-60"
        />
        <h1 className="font-serif text-2xl tracking-wide mb-8">Accès réservé</h1>
        <form className="w-full flex flex-col gap-6">
          <input
            type="password"
            placeholder="Code d'accès"
            className="bg-transparent border-b border-[var(--border)] py-3 text-center text-[var(--text)] placeholder:text-[var(--muted)] focus:outline-none focus:border-[var(--accent)] transition-colors"
          />
          <button
            type="submit"
            className="px-10 py-4 border border-[var(--border)] text-[var(--muted)] uppercase tracking-[0.3em] text-sm transition-all duration-500 hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            Valider
          </button>
        </form>
      </div>
    </main>
  );
}