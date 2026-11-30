import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="border-t border-[var(--border)] py-16 px-6">
      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
        <div>
          <h3 className="font-serif text-sm tracking-widest uppercase text-[var(--muted)] mb-6">Nous contacter</h3>
          <p className="text-[var(--muted)] text-sm leading-relaxed">
            Sur rendez-vous uniquement.<br />
            atelier@ebenisterie-des-arcanes.fr<br />
            France
          </p>
        </div>
        <div>
          <h3 className="font-serif text-sm tracking-widest uppercase text-[var(--muted)] mb-6">Informations</h3>
          <ul className="text-[var(--muted)] text-sm leading-relaxed space-y-2">
            <li><Link href="/mentions-legales" className="hover:text-[var(--accent)] transition-colors">Mentions légales</Link></li>
            <li><Link href="/cgv" className="hover:text-[var(--accent)] transition-colors">CGV</Link></li>
            <li><Link href="/confidentialite" className="hover:text-[var(--accent)] transition-colors">Confidentialité</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="font-serif text-sm tracking-widest uppercase text-[var(--muted)] mb-6">Notre engagement</h3>
          <p className="text-[var(--muted)] text-sm leading-relaxed">
            Chaque commande, chaque échange, chaque mesure reste confidentiel. Nous ne photographions pas, nous ne publions pas, nous ne transmettons pas. Votre espace est le nôtre à protéger.
          </p>
        </div>
      </div>
      <div className="max-w-4xl mx-auto mt-12 pt-8 border-t border-[var(--border)] text-center">
        <p className="text-xs text-[var(--muted)] tracking-widest uppercase">
          L'Ébénisterie des Arcanes — Tous droits réservés
        </p>
      </div>
    </footer>
  );
}
