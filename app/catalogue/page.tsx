import Link from 'next/link';
import Image from 'next/image';
import Footer from '@/components/Footer';

const gammes = [
  { nom: 'Obsidienne', slug: 'obsidienne', desc: 'Le lieu dédié. Verre volcanique noir, structure assumée.' },
  { nom: 'Opale', slug: 'opale', desc: 'Le meuble qui n\'en a pas l\'air. Reflets changeants, secret gardé.' },
  { nom: 'Onyx', slug: 'onyx', desc: 'Le jour, rien. Le soir, tout. Rubanné, compact, silencieux.' },
  { nom: 'Magnétite', slug: 'magnetite', desc: 'Le cuir qui suit le bois. Noir métallique, attirant.' },
  { nom: 'Émeraude', slug: 'emeraude', desc: 'On n\'y contraint rien. On s\'y installe. Vert précieux, courbes douces.' },
  { nom: 'Écrin', slug: 'ecrin', desc: 'Chaque gamme a sa place. Le coffret qui protège et met en valeur.' },
];

export default function CataloguePage() {
  return (
    <main className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <header className="border-b border-[var(--border)] py-8 px-6">
        <Link href="/" className="inline-block">
          <Image src="/logo.jpg" alt="L'Ébénisterie des Arcanes" width={120} height={120} className="mx-auto" />
        </Link>
        <h1 className="font-serif text-3xl text-center mt-6 tracking-wide">Catalogue</h1>
        <p className="text-center text-[var(--muted)] mt-2 text-sm tracking-widest uppercase">Six gammes. Un seul secret.</p>
      </header>
      <section className="max-w-4xl mx-auto py-16 px-6 grid gap-8">
        {gammes.map((g) => (
          <Link key={g.slug} href={"/catalogue/" + g.slug} className="group block border border-[var(--border)] p-8 hover:border-[var(--accent)] transition-colors">
            <h2 className="font-serif text-2xl group-hover:text-[var(--accent)] transition-colors">{g.nom}</h2>
            <p className="text-[var(--muted)] mt-2 text-sm leading-relaxed">{g.desc}</p>
          </Link>
        ))}
      </section>
      <Footer />
    </main>
  );
}
