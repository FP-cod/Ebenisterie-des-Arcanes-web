import Link from 'next/link';
import Image from 'next/image';

export default function AccueilPage() {
  return (
    <main className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <header className="border-b border-[var(--border)] py-8 px-6">
        <Link href="/" className="inline-block">
          <Image src="/logo.jpg" alt="L'Ébénisterie des Arcanes" width={100} height={100} className="mx-auto" />
        </Link>
      </header>

      <section className="max-w-3xl mx-auto py-24 px-6 text-center">
        <p className="font-serif text-3xl md:text-4xl leading-relaxed tracking-wide">
          L'Ébénisterie des Arcanes crée des meubles à secret.
        </p>
        <p className="font-serif text-3xl md:text-4xl leading-relaxed tracking-wide mt-6">
          Des pièces qui dissimulent une autre fonction —
          <br className="hidden md:block" />
          le geste, le lieu, le moment.
        </p>
      </section>

      <section className="max-w-2xl mx-auto py-16 px-6 border-t border-[var(--border)]">
        <h2 className="font-serif text-xl tracking-widest uppercase text-[var(--muted)] mb-8">L'esprit</h2>
        <p className="text-[var(--muted)] leading-relaxed text-lg">
          Le bois est notre mémoire. Chaque meuble est dessiné pour durer, pour se transformer, pour surprendre celui qui sait regarder. Nous travaillons dans la discrétion absolue : ce qui compte ne se montre pas, il se dévoile.
        </p>
      </section>

      <section className="max-w-2xl mx-auto py-16 px-6 border-t border-[var(--border)]">
        <h2 className="font-serif text-xl tracking-widest uppercase text-[var(--muted)] mb-8">Ce qu'on vend</h2>
        <p className="text-[var(--muted)] leading-relaxed text-lg">
          Pas du mobilier. Une relation. Chaque commande est unique, conçue avec vous, pour votre espace, votre usage, votre silence. Du banc de chambre au canapé de salon, de l'accessoire en cuir au coffre de rangement — six gammes, un seul principe : la matière au service du secret.
        </p>
      </section>

      <section className="max-w-2xl mx-auto py-16 px-6 border-t border-[var(--border)] text-center">
        <h2 className="font-serif text-xl tracking-widest uppercase text-[var(--muted)] mb-8">Où on va</h2>
        <p className="text-[var(--muted)] leading-relaxed text-lg">
          Vers un atelier où chaque geste compte. Vers des clients qui comprennent pourquoi une porte a trois branches. Vers la luxe discret — celui qu'on ne photographie pas, qu'on ne poste pas, qu'on transmet.
        </p>
      </section>

      <section className="py-24 px-6 text-center">
        <Link
          href="/catalogue"
          className="inline-block px-12 py-4 border border-[var(--border)] text-[var(--text)] uppercase tracking-[0.3em] text-sm transition-all duration-500 hover:border-[var(--accent)] hover:text-[var(--accent)]"
        >
          Découvrir les gammes
        </Link>
      </section>

      <footer className="border-t border-[var(--border)] py-8 px-6 text-center">
        <p className="text-xs text-[var(--muted)] tracking-widest uppercase">
          L'Ébénisterie des Arcanes
        </p>
      </footer>
    </main>
  );
}
