import Link from 'next/link';
import Image from 'next/image';

export default function MagnetitePage() {
  return (
    <main className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <header className="border-b border-[var(--border)] py-8 px-6">
        <Link href="/catalogue" className="text-sm text-[var(--muted)] hover:text-[var(--accent)] transition-colors">← Catalogue</Link>
        <h1 className="font-serif text-4xl text-center mt-6 tracking-wide">Magnétite</h1>
        <p className="text-center text-[var(--muted)] mt-3 text-sm tracking-widest uppercase">Accessoires</p>
      </header>
      <section className="max-w-3xl mx-auto py-16 px-6">
        <p className="text-[var(--muted)] leading-relaxed text-center">Liens, colliers, floggers, menottes, harnais. Pièces d'accompagnement aux gammes de meubles. Cohérence chromatique et matérielle.</p>
        <div className="mt-16 text-center">
          <p className="text-sm text-[var(--muted)]">Contenu à venir — séries et typologies en cours de référencement.</p>
        </div>
      </section>
    </main>
  );
}
