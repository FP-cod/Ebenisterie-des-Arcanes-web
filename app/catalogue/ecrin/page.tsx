import Link from 'next/link';
import Image from 'next/image';

export default function EcrinPage() {
  return (
    <main className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <header className="border-b border-[var(--border)] py-8 px-6">
        <Link href="/catalogue" className="text-sm text-[var(--muted)] hover:text-[var(--accent)] transition-colors">← Catalogue</Link>
        <h1 className="font-serif text-4xl text-center mt-6 tracking-wide">Écrin</h1>
        <p className="text-center text-[var(--muted)] mt-3 text-sm tracking-widest uppercase">Le coffret qui protège. Contenant précieux, fermeture délicate, contenu mis en valeur.</p>
      </header>
      <section className="max-w-3xl mx-auto py-16 px-6">
        <p className="font-serif text-2xl text-center text-[var(--text)]">Chaque gamme a sa place.</p>
        <p className="text-[var(--muted)] leading-relaxed text-center mt-8">Armoires, râteliers, coffres — le rangement qui met en valeur. La dernière pièce du puzzle, et peut-être la plus silencieuse.</p>
        <div className="mt-16 text-center">
          <p className="text-sm text-[var(--muted)]">Contenu à venir — séries et typologies en cours de référencement.</p>
        </div>
      </section>
    </main>
  );
}
