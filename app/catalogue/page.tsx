import Link from 'next/link';
import Image from 'next/image';

const gammes = [
  { nom: 'Obsidienne', slug: 'obsidienne', desc: 'Meubles pour salles de jeux dédiées. Esthétique assumée, fonctionnelle et robuste.' },
  { nom: 'Opale', slug: 'opale', desc: 'Meubles dissimulés et transformables pour les pièces de vie. Discrétion maximale.' },
  { nom: 'Onyx', slug: 'onyx', desc: 'Meubles entièrement pliables qui se cachent sous le lit. Compacité et légèreté.' },
  { nom: 'Magnétite', slug: 'magnetite', desc: 'Accessoires : liens, colliers, floggers, menottes, harnais.' },
  { nom: 'Émeraude', slug: 'emeraude', desc: 'Assises fixes orientées sex-positif, tantrisme et bien-être. Courbes douces, matières chaleureuses.' },
  { nom: 'Écrin', slug: 'ecrin', desc: 'Armoires, râteliers, coffres et supports d\'accompagnement des gammes.' },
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
    </main>
  );
}
