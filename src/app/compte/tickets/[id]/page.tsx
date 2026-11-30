import Link from 'next/link';

const mockTicket = {
  id: '2b3c4d5e-6f7a-8b9c-0d1e-2f3a4b5c6d7e'
,
  sujet: 'Devis sur mesure Magnétite harnais taille XL'
,
  statut: 'en_cours' as const,
  createdAt: '2026-11-25T10:00:00Z'
,
  messages: [
    {
      id: 'm1'
,
      auteur: 'client' as const,
      contenu:
        'Bonjour, je souhaiterais un harnais Magnétite en taille XL, en cuir cognac, avec un anneau central renforcé. Est-ce que c\'est faisable ?'
,
      createdAt: '2026-11-25T10:00:00Z'
,
    },
    {
      id: 'm2'
,
      auteur: 'admin' as const,
      contenu:
        'Bonjour Jean, merci pour votre message. La taille XL est tout à fait réalisable. Pour le renfort de l\'anneau central, nous étudions la charge avant de vous confirmer. Pouvez-vous m\'indiquer votre tour de taille et votre poids approximatif ?'
,
      createdAt: '2026-11-25T14:20:00Z'
,
    },
    {
      id: 'm3'
,
      auteur: 'client' as const,
      contenu:
        'Tour de taille 110 cm, poids 95 kg. Le cuir cognac me convient, mais j\'hésite sur la finition : mate ou brillante ?'
,
      createdAt: '2026-11-26T09:30:00Z'
,
    },
    {
      id: 'm4'
,
      auteur: 'admin' as const,
      contenu:
        'La finition mate est plus discrète et vieillit mieux. Les deux sont traitées pour résister à l\'humidité. Je vous conseille la mate pour un usage intensif.'
,
      createdAt: '2026-11-26T16:45:00Z'
,
    },
    {
      id: 'm5'
,
      auteur: 'client' as const,
      contenu:
        'Parfait, on part sur la mate. Est-il possible d\'ajouter un système de verrouillage rapide type clip sécurisé ?'
,
      createdAt: '2026-11-28T11:10:00Z'
,
    },
    {
      id: 'm6'
,
      auteur: 'admin' as const,
      contenu:
        'Le clip sécurisé est faisable. Délai fabrication estimé : 3 semaines hors stock cuir. Je vous envoie le devis détaillé sous 48h.'
,
      createdAt: '2026-11-29T08:00:00Z'
,
    },
    {
      id: 'm7'
,
      auteur: 'client' as const,
      contenu:
        'Trois semaines, c\'est acceptable. Le clip m\'intéresse. Pouvez-vous m\'envoyer le devis avec le renfort et le clip ? Un acompte est-il possible ?'
,
      createdAt: '2026-11-30T11:42:00Z'
,
    },
  ],

  devis: {
    numero: 'DEV-2026-0087'
,
    date: '2026-11-30'
,
    lignes: [
      { libelle: 'Harnais Magnétite XL, cuir cognac finition mate', montant: 420 },
      { libelle: 'Renfort anneau central', montant: 45 },
      { libelle: 'Clip sécurisé', montant: 60 },
    ],
    total: 525,
    acomptePropose: 160,
  },

};

export default function CompteTicketPage() {
  const ticket = mockTicket;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 text-sm text-neutral-500">
        <Link href="/compte" className="hover:text-neutral-300">
          Votre espace
        </Link>
        <span>/
        </span>
        <span className="text-neutral-300">Ticket</span>
      </div>

      <div className="border border-neutral-800 bg-neutral-950/50 p-6">
        <div className="flex items-start justify-between mb-6">
          <div>
            <h1 className="text-xl text-neutral-100 font-light">
              {ticket.sujet}
            </h1>
            <p className="text-xs text-neutral-600 mt-1">
              Ouvert le {new Date(ticket.createdAt).toLocaleDateString('fr-FR')}
            </p>
          </div>
          <span className="px-2 py-0.5 text-xs border border-blue-700/50 bg-blue-900/40 text-blue-200 rounded">
            En cours
          </span>
        </div>

        <div className="space-y-4">
          {ticket.messages.map((msg) => (
            <div
              key={msg.id}
              className={
                'p-4 border ' +
                (msg.auteur === 'client'
                  ? 'border-neutral-800 bg-neutral-900/30'
                  : 'border-neutral-800 bg-neutral-950/50 ml-8')
              }
            >
              <div className="flex items-center justify-between mb-2">
                <span
                  className={
                    'text-xs uppercase tracking-widest ' +
                    (msg.auteur === 'client' ? 'text-amber-300' : 'text-neutral-400')
                  }
                >
                  {msg.auteur === 'client' ? 'Vous' : 'L\'Atelier'}
                </span>
                <span className="text-xs text-neutral-600">
                  {new Date(msg.createdAt).toLocaleString('fr-FR', {
                    day: '2-digit'
,
                    month: '2-digit'
,
                    hour: '2-digit'
,
                    minute: '2-digit'
,
                  })}
                </span>
              </div>
              <p className="text-sm text-neutral-300 leading-relaxed whitespace-pre-wrap">
                {msg.contenu}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-6 pt-4 border-t border-neutral-800">
          <textarea
            rows={3}
            placeholder="Votre message..."
            className="w-full bg-neutral-950 border border-neutral-800 text-neutral-300 text-sm p-3 placeholder:text-neutral-600 focus:border-neutral-600 focus:outline-none resize-none"
          />
          <div className="flex justify-end mt-2">
            <button className="px-4 py-2 text-sm bg-neutral-100 text-neutral-950 hover:bg-white transition-colors">
              Envoyer
            </button>
          </div>
        </div>
      </div>

      {ticket.devis && (
        <div className="border border-neutral-800 bg-neutral-950/50 p-6">
          <h2 className="text-xs uppercase tracking-widest text-neutral-500 mb-4">
            Devis {ticket.devis.numero} — {new Date(ticket.devis.date).toLocaleDateString('fr-FR')}
          </h2>
          <div className="space-y-2">
            {ticket.devis.lignes.map((l, i) => (
              <div key={i} className="flex justify-between text-sm">
                <span className="text-neutral-400">{l.libelle}</span>
                <span className="text-neutral-200">
                  {l.montant.toLocaleString('fr-FR')} €
                </span>
              </div>
            ))}
            <div className="border-t border-neutral-800 pt-2 flex justify-between">
              <span className="text-neutral-300">Total</span>
              <span className="text-neutral-100">
                {ticket.devis.total.toLocaleString('fr-FR')} €
              </span>
            </div>
            <div className="flex justify-between text-sm text-amber-300">
              <span>Acompte proposé (30 %)</span>
              <span>{ticket.devis.acomptePropose.toLocaleString('fr-FR')} €</span>
            </div>
          </div>
          <div className="flex gap-3 mt-6">
            <button className="px-4 py-2 text-sm bg-neutral-100 text-neutral-950 hover:bg-white transition-colors">
              Accepter le devis
            </button>
            <button className="px-4 py-2 text-sm border border-neutral-700 text-neutral-300 hover:border-neutral-500 transition-colors">
              Demander une modification
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
