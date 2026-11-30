export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6 text-center">
      <img
        src="/logo.jpg"
        alt="L'Ébénisterie des Arcanes"
        className="w-48 h-48 mb-12 object-contain"
      />
      <p className="text-arcanes-brass tracking-[0.3em] text-xs uppercase mb-8">
        L’Ébénisterie des Arcanes
      </p>
      <h1 className="text-5xl md:text-7xl font-serif text-neutral-50 leading-tight max-w-4xl">
        Ce qui se cache<br />
        <span className="text-arcanes-brass">mérite d’être trouvé</span>
      </h1>
      <p className="mt-12 text-arcanes-muted max-w-md text-lg leading-relaxed">
        Meubles à secret. Mécanismes discrets. Un savoir-faire réservé à ceux qui savent.
      </p>
    </main>
  );
}