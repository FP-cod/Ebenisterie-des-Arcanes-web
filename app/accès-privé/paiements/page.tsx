import Link from 'next/link';

export default function AdminPaiementsPage() {
  return (
    <main className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <header className="border-b border-[var(--border)] py-6 px-6 flex items-center justify-between">
        <Link href="/accès-privé" className="text-sm text-[var(--muted)] hover:text-[var(--accent)] transition-colors">← Retour</Link>
        <h1 className="font-serif text-2xl tracking-wide">Paiements</h1>
        <div />
      </header>
      <section className="max-w-6xl mx-auto py-16 px-6">
        <p className="text-[var(--muted)] text-center">Suivi des paiements et acomptes à venir.</p>
      </section>
    </main>
  );
}