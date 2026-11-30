import Link from 'next/link';
import Image from 'next/image';

export default function OpalePage() {
  return (
    <main className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <header className="border-b border-[var(--border)] py-8 px-6">
        <Link href="/catalogue" className="text-sm text-[var(--muted)] hover:text-[var(--accent)] transition-colors">← Catalogue</Link>
        <h1 className="font-serif text-4xl text-center mt-6 tracking-wide">Opale</h1>
        <p className="text-center text-[var(--muted)] mt-3 text-sm tracking-widest uppercase">Meubles dissimulés et transformables</p>
      </header>
      <section className="max-w-3xl mx-auto py-16 px-6">
        <p className="text-[var(--muted)] leading-relaxed text-center">Canapés, banquettes, poufs qui se transforment. Discrétion maximale, mécanismes cachés. Le meuble de la pièce de vie qui garde son secret.</p>
        <div className="mt-16 text-center">
          <p className="text-sm text-[var(--muted)]">Contenu à venir — séries et typologies en cours de référencement.</p>
        </div>
      </section>
    </main>
  );
}
