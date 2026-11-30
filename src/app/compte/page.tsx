import Link from 'next/link';

const client = {
  nom: 'Jean Martin',
  email: 'jean.martin@example.com'
,
  commandes: [
    {
      id: 'CMD-2026-0142',
      date: '2026-11-12',
      gamme: 'Opale',
      description: 'Banquette Opale, cuir cognac, finition mate'
,
      montant: 3200,
      statut: 'en_production' as const,
      acompte: 960,
      solde: 2240,
    },
    {
      id: 'CMD-2026-0105',
      date: '2026-09-03',
      gamme: 'Magnétite'
,
      description: 'Collier Magnétite, cuir noir, boucle laiton'
,
      montant: 180,
      statut: 'livree' as const,
      acompte: 180,
      solde: 0,
    },
    {
      id: 'CMD-2025-0389'
,
      date: '2025-12-18'
,
      gamme: 'Émeraude'
,
      description: 'Fauteuil Émeraude, velours vert, appuie lombaire intégré'
,
      montant: 1450,
      statut: 'livree' as const,
      acompte: 1450,
      solde: 0,
    },
  ],

  tickets: [
    {
      id: '2b3c4d5e-6f7a-8b9c-0d1e-2f3a4b5c6d7e'
,
      sujet: 'Devis sur mesure Magnétite harnais taille XL'
,
      statut: 'en_cours' as const,
      dernierMessage: '2026-11-30'
,
      nonLus: 0,
    },
    {
      id: '5e6f7a8b-9c0d-1e2f-3a4b-5c6d7e8f9a0b'
,
      sujet: 'Suivi commande CMD-2026-0142'
,
      statut: 'ouvert' as const,
      dernierMessage: '2026-11-29'
,
      nonLus: 1,
    },
  ],

  paiements: [
    {
      id: 'p1'
,
      date: '2026-11-14'
,
      commande: 'CMD-2026-0142'
,
      type: 'acompte' as const,
      montant: 960,
      statut: 'paye' as const,
    },
    {
      id: 'p2'
,
      date: '2026-09-05'
,
      commande: 'CMD-2026-0105'
,
      type: 'solde' as const,
      montant: 180,
      statut: 'paye' as const,
    },
    {
      id: 'p3'
,
      date: '2025-12-20'
,
      commande: 'CMD-2025-0389'
,
      type: 'solde' as const,
      montant: 1450,
      statut: 'paye' as const,
    },
  ],

  factures: [
    {
      numero: 'FAC-2026-0142-A'
,
      date: '2026-11-14'
,
      commande: 'CMD-2026-0142'
,
      montant: 960,
      type: 'Acompte' as const,
    },
    {
      numero: 'FAC-2026-0105'
,
      date: '2026-09-05'
,
      commande: 'CMD-2026-0105'
,
      montant: 180,
      type: 'Solde' as const,
    },
    {
      numero: 'FAC-2025-0389'
,
      date: '2025-12-20'
,
      commande: 'CMD-2025-0389'
,
      montant: 1450,
      type: 'Solde' as const,
    },
  ],

  soldeRestant: 2240,
};

const statutCommande: Record<string, string> = {
  devis: 'Devis'
,
  confirmee: 'Confirmée'
,
  en_production: 'En production'
,
  terminee: 'Terminée'
,
  livree: 'Livrée'
,
  annulee: 'Annulée'
,
};

const statutColors: Record<string, string> = {
  devis: 'text-neutral-500'
,
  confirmee: 'text-blue-300'
,
  en_production: 'text-amber-300'
,
  terminee: 'text-emerald-300'
,
  livree: 'text-neutral-400'
,
  annulee: 'text-red-300'
,
};

export default function ComptePage() {
  return (
    <div className="space-y-12">
      <div>
        <h1 className="text-2xl font-light text-neutral-100 tracking-wide">
          Votre espace
        </h1>
        <p className="text-sm text-neutral-500 mt-1">{client.nom}</p>
      </div>

      <section className="border border-neutral-800 bg-neutral-950/50 p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-widest text-neutral-500">
              Solde restant à régler
            </p>
            <p className="text-3xl text-neutral-100 mt-2 font-light">
              {client.soldeRestant.toLocaleString('fr-FR')} €
            </p>
          </div>
          <button className="px-4 py-2 text-sm border border-neutral-700 text-neutral-300 hover:border-neutral-500 hover:text-neutral-100 transition-colors">
            Régler maintenant
          </button>
        </div>
      </section>

      <section>
        <h2 className="text-xs uppercase tracking-widest text-neutral-500 mb-4">
          Historique des commandes
        </h2>
        <div className="border border-neutral-800">
          {client.commandes.map((cmd, i) => (
            <div
              key={cmd.id}
              className={
                'p-4 flex items-center justify-between ' +
                (i < client.commandes.length - 1 ? 'border-b border-neutral-900' : '')
              }
            >
              <div>
                <p className="text-neutral-200 text-sm">{cmd.description}</p>
                <p className="text-xs text-neutral-600 mt-1">
                  {cmd.id} — {new Date(cmd.date).toLocaleDateString('fr-FR')} —{' '}
                  {cmd.gamme}
                </p>
              </div>
              <div className="text-right">
                <p className="text-neutral-200 text-sm">
                  {cmd.montant.toLocaleString('fr-FR')} €
                </p>
                <p className={
                  'text-xs mt-1 ' + statutColors[cmd.statut]
                }>
                  {statutCommande[cmd.statut]}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-xs uppercase tracking-widest text-neutral-500 mb-4">
          Vos conversations
        </h2>
        <div className="border border-neutral-800">
          {client.tickets.map((t, i) => (
            <Link
              key={t.id}
              href={"/compte/tickets/" + t.id}
              className={
                'block p-4 hover:bg-neutral-950/80 transition-colors ' +
                (i < client.tickets.length - 1 ? 'border-b border-neutral-900' : '')
              }
            >
              <div className="flex items-center justify-between">
                <p className="text-neutral-300 text-sm">{t.sujet}</p>
                {t.nonLus > 0 && (
                  <span className="text-xs text-amber-300">
                    {t.nonLus} nouveau{t.nonLus > 1 ? 'x' : ''}
                  </span>
                )}
              </div>
              <p className="text-xs text-neutral-600 mt-1">
                Dernier message le{' '}
                {new Date(t.dernierMessage).toLocaleDateString('fr-FR')} —{' '}
                {t.statut === 'en_cours' ? 'En cours' : 'Ouvert'}
              </p>
            </Link>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-xs uppercase tracking-widest text-neutral-500 mb-4">
          Historique des paiements
        </h2>
        <div className="border border-neutral-800">
          {client.paiements.map((p, i) => (
            <div
              key={p.id}
              className={
                'p-4 flex items-center justify-between ' +
                (i < client.paiements.length - 1 ? 'border-b border-neutral-900' : '')
              }
            >
              <div>
                <p className="text-neutral-300 text-sm">
                  {p.type === 'acompte' ? 'Acompte' : 'Solde'} — {p.commande}
                </p>
                <p className="text-xs text-neutral-600 mt-1">
                  {new Date(p.date).toLocaleDateString('fr-FR')}
                </p>
              </div>
              <p className="text-neutral-200 text-sm">
                {p.montant.toLocaleString('fr-FR')} €
              </p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-xs uppercase tracking-widest text-neutral-500 mb-4">
          Factures
        </h2>
        <div className="border border-neutral-800">
          {client.factures.map((f, i) => (
            <div
              key={f.numero}
              className={
                'p-4 flex items-center justify-between ' +
                (i < client.factures.length - 1 ? 'border-b border-neutral-900' : '')
              }
            >
              <div>
                <p className="text-neutral-300 text-sm">{f.numero}</p>
                <p className="text-xs text-neutral-600 mt-1">
                  {f.type} — {f.commande} —{' '}
                  {new Date(f.date).toLocaleDateString('fr-FR')}
                </p>
              </div>
              <div className="flex items-center gap-4">
                <p className="text-neutral-200 text-sm">
                  {f.montant.toLocaleString('fr-FR')} €
                </p>
                <button className="text-xs text-neutral-500 hover:text-neutral-300 transition-colors">
                  Télécharger
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
