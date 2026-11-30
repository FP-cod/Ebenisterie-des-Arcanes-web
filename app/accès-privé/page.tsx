import Link from 'next/link';
import Image from 'next/image';

export default function AdminDashboardPage() {
  return (
    <main className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <header className="border-b border-[var(--border)] py-6 px-6 flex items-center justify-between">
        <Link href="/" className="inline-block">
          <Image src="/logo.jpg" alt="L'Ébénisterie des Arcanes" width={60} height={60} />
        </Link>
        <nav className="flex gap-8 text-sm tracking-widest uppercase">
          <Link href="/accès-privé" className="text-[var(--muted)] hover:text-[var(--accent)] transition-colors">Tableau de bord</Link>
          <Link href="/accès-privé/clients" className="text-[var(--muted)] hover:text-[var(--accent)] transition-colors">Clients</Link>
          <Link href="/accès-privé/commandes" className="text-[var(--muted)] hover:text-[var(--accent)] transition-colors">Commandes</Link>
          <Link href="/accès-privé/paiements" className="text-[var(--muted)] hover:text-[var(--accent)] transition-colors">Paiements</Link>
        </nav>
      </header>
      <section className="max-w-6xl mx-auto py-16 px-6">
        <h1 className="font-serif text-3xl tracking-wide mb-12">Tableau de bord</h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="border border-[var(--border)] p-8">
            <p className="text-sm text-[var(--muted)] tracking-widest uppercase mb-2">Commandes actives</p>
            <p className="font-serif text-4xl">—</p>
          </div>
          <div className="border border-[var(--border)] p-8">
            <p className="text-sm text-[var(--muted)] tracking-widest uppercase mb-2">Clients</p>
            <p className="font-serif text-4xl">—</p>
          </div>
          <div className="border border-[var(--border)] p-8">
            <p className="text-sm text-[var(--muted)] tracking-widest uppercase mb-2">À encaisser</p>
            <p className="font-serif text-4xl">—</p>
          </div>
        </div>
      </section>
    </main>
  );
}