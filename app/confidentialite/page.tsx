import Link from 'next/link';
import Image from 'next/image';
import Footer from '@/components/Footer';

export default function ConfidentialitePage() {
  return (
    <main className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <header className="border-b border-[var(--border)] py-8 px-6">
        <Link href="/" className="inline-block">
          <Image src="/logo.jpg" alt="L'Ébénisterie des Arcanes" width={100} height={100} className="mx-auto" />
        </Link>
        <h1 className="font-serif text-3xl text-center mt-6 tracking-wide">Confidentialité</h1>
      </header>

      <article className="max-w-2xl mx-auto py-16 px-6 space-y-12">
        <section>
          <h2 className="font-serif text-xl tracking-widest uppercase text-[var(--muted)] mb-6">Principe</h2>
          <p className="text-[var(--muted)] leading-relaxed">
            L'Ébénisterie des Arcanes traite la discrétion comme une matière première, au même titre que le bois ou le laiton. Tout ce qui touche à votre commande, votre espace, votre vie intime, est protégé par défaut — pas sur demande, par principe.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-xl tracking-widest uppercase text-[var(--muted)] mb-6">Ce que nous ne faisons pas</h2>
          <ul className="text-[var(--muted)] leading-relaxed space-y-3">
            <li>— Nous ne photographions aucun meuble livré sans votre accord écrit explicite.</li>
            <li>— Nous ne publions aucune image, aucun témoignage, aucune référence client sur nos supports, nos réseaux ou notre site.</li>
            <li>— Nous ne communiquons à aucun tiers l'identité d'un client, l'adresse de livraison, ni la nature d'une commande.</li>
            <li>— Nous ne conservons pas de données de paiement au-delà du traitement de la transaction.</li>
          </ul>
        </section>

        <section>
          <h2 className="font-serif text-xl tracking-widest uppercase text-[var(--muted)] mb-6">Ce que nous faisons</h2>
          <ul className="text-[var(--muted)] leading-relaxed space-y-3">
            <li>— Nous utilisons un système de paiement sécurisé, sans stockage des coordonnées bancaires.</li>
            <li>— Nous limitons l'accès aux informations clients au personnel strictement nécessaire, soumis à la même obligation de discrétion.</li>
            <li>— Nous détruisons ou anonymisons les documents de travail une fois la commande terminée, sauf obligation légale contraire.</li>
            <li>— Nous répondons sous quarante-huit heures à toute demande de suppression ou d'accès à vos données.</li>
          </ul>
        </section>

        <section>
          <h2 className="font-serif text-xl tracking-widest uppercase text-[var(--muted)] mb-6">Clause de non-divulgation</h2>
          <p className="text-[var(--muted)] leading-relaxed">
            Toute personne travaillant pour ou avec L'Ébénisterie des Arcanes — artisan, employé, sous-traitant, livreur — signe un engagement de confidentialité couvrant l'identité des clients, le contenu des commandes et les lieux de livraison. La violation de cet engagement entraîne la rupture immédiate du contrat et des poursuites civiles.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-xl tracking-widest uppercase text-[var(--muted)] mb-6">Vos droits</h2>
          <p className="text-[var(--muted)] leading-relaxed">
            Conformément au RGPD, vous pouvez demander l'accès, la rectification ou la suppression de vos données personnelles à tout moment. Pour exercer ces droits, écrivez-nous : confidentialite@ebenisterie-des-arcanes.fr. Nous vous répondrons dans les meilleurs délais.
          </p>
        </section>

        <section className="pt-8 border-t border-[var(--border)]">
          <p className="text-[var(--muted)] text-sm leading-relaxed">
            Dernière mise à jour : novembre deux mille vingt-six.<br />
            L'Ébénisterie des Arcanes, France.
          </p>
        </section>
      </article>

      <Footer />
    </main>
  );
}
