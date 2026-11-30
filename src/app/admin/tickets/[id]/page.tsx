import Link from 'next/link';

const mockTicket = {
  id: '2b3c4d5e-6f7a-8b9c-0d1e-2f3a4b5c6d7e',
  client: {
    id: 'c1d2e3f4-a5b6-7c8d-9e0f-1a2b3c4d5e6f',
    nom: 'Jean Martin',
    email: 'jean.martin@example.com',
    telephone: '+33 6 12 34 56 78',
    notes: 'Client fidèle depuis 2024. Sérieux, précis dans ses demandes.',
  },
  sujet: 'Devis sur mesure Magnétite harnais sur mesure taille XL',
  statut: 'en_cours' as const,
  priorite: 'haute' as const,
  commande: null,
  createdAt: '2026-11-25T10:00:00Z',
  updatedAt: '2026-11-30T11:42:00Z'
,
  messages: [
    {
      id: 'm1',
      auteur: 'client' as const,
      contenu:
        'Bonjour, je souhaiterais un harnais Magnétite en taille XL, en cuir cognac, avec un anneau central renforcé. Est-ce que c\'est faisable ? J\'ai vu le modèle de base sur le site mais je voudrais une version adaptée à ma morphologie.',
      createdAt: '2026-11-25T10:00:00Z',
      lu: true,
    },
    {
      id: 'm2',
      auteur: 'admin' as const,
      contenu:
        'Bonjour Jean, merci pour votre message. La taille XL est tout à fait réalisable. Pour le renfort de l\'anneau central, notre agent Faisabilité technique va étudier la charge avant de vous confirmer. Pouvez-vous m\'indiquer votre tour de taille et votre poids approximatif pour affiner le dimensionnement ?',
      createdAt: '2026-11-25T14:20:00Z',
      lu: true,
    },
    {
      id: 'm3',
      auteur: 'client' as const,
      contenu:
        'Tour de taille 110 cm, poids 95 kg. Le cuir cognac me convient, mais j\'hésite sur la finition : mate ou brillante ? Y a-t-il une différence de tenue dans le temps ?',
      createdAt: '2026-11-26T09:30:00Z',
      lu: true,
    },
    {
      id: 'm4',
      auteur: 'admin' as const,
      contenu:
        'La finition mate est plus discrète et vieillit mieux avec l\'usage quotidien. La brillante demande plus d\'entretien. Les deux sont traitées pour résister à l\'humidité. Je vous conseille la mate pour un usage intensif.',
      createdAt: '2026-11-26T16:45:00Z',
      lu: true,
    },
    {
      id: 'm5',
      auteur: 'client' as const,
      contenu:
        'Parfait, on part sur la mate. Autre question : est-il possible d\'ajouter un système de verrouillage rapide sur les attaches, type clip sécurisé ? J\'ai vu que c\'était une option sur certains modèles.',
      createdAt: '2026-11-28T11:10:00Z',
      lu: true,
    },
    {
      id: 'm6',
      auteur: 'systeme' as const,
      contenu:
        'Faisabilité technique : go sous réserves chiffrées. Renfort anneau central +2% coût matière. Clip sécurisé : faisable, +1 composant métallique. Délai fabrication estimé : 3 semaines hors stock cuir.',
      createdAt: '2026-11-29T08:00:00Z',
      lu: true,
    },
    {
      id: 'm7',
      auteur: 'client' as const,
      contenu:
        'Trois semaines, c\'est acceptable. Le clip sécurisé m\'intéresse. Pouvez-vous m\'envoyer un devis détaillé avec le renfort et le clip ? Je voudrais aussi savoir si un acompte est possible.',
      createdAt: '2026-11-30T11:42:00Z',
      lu: false,
    },
  ],

  notesInternes:
    'Client à fort potentiel. Intéressé par plusieurs gammes. À proposer un rendez-vous visio pour le sur-mesure complet.',
};

const statutLabels: Record<string, string> = {
  ouvert: 'Ouvert',
  en_cours: 'En cours',
  en_attente: 'En attente client',
  resolu: 'Résolu',
  ferme: 'Fermé',
};

const statutColors: Record<string, string> = {
  ouvert: 'bg-amber-900/40 text-amber-200 border-amber-700/50',
  en_cours: 'bg-blue-900/40 text-blue-200 border-blue-700/50',
  en_attente: 'bg-orange-900/40 text-orange-200 border-orange-700/50',
  resolu: 'bg-emerald-900/40 text-emerald-200 border-emerald-700/50',
  ferme: 'bg-neutral-800 text-neutral-400 border-neutral-700/50',
};

export default function TicketDetailPage() {
  const ticket = mockTicket;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 text-sm text-neutral-500">
        <Link href="/admin/tickets" className="hover:text-neutral-300">
          Tickets
        </Link>
        <span>/
        </span>
        <span className="text-neutral-300">{ticket.client.nom}</span>
      </div>

      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-2 space-y-4">
          <div className="border border-neutral-800 bg-neutral-950/50 p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h1 className="text-xl text-neutral-100 font-light">
                  {ticket.sujet}
                </h1>
                <p className="text-xs text-neutral-600 mt-1">
                  Créé le{' '}
                  {new Date(ticket.createdAt).toLocaleDateString('fr-FR')} — Mis à
                  jour le{' '}
                  {new Date(ticket.updatedAt).toLocaleDateString('fr-FR')}
                </p>
              </div>
              <div className="flex gap-2">
                <span
                  className={
                    'px-2 py-0.5 text-xs border rounded ' +
                    statutColors[ticket.statut]
                  }
                >
                  {statutLabels[ticket.statut]}
                </span>
                <span className="px-2 py-0.5 text-xs border border-neutral-700 text-orange-300 rounded">
                  {ticket.priorite}
                </span>
              </div>
            </div>

            <div className="space-y-4">
              {ticket.messages.map((msg) => (
                <div
                  key={msg.id}
                  className={
                    'p-4 border ' +
                    (msg.auteur === 'client'
                      ? 'border-neutral-800 bg-neutral-900/30'
                      : msg.auteur === 'admin'
                        ? 'border-neutral-800 bg-neutral-950/50 ml-8'
                        : 'border-dashed border-neutral-700 bg-transparent text-neutral-500')
                  }
                >
                  <div className="flex items-center justify-between mb-2">
                    <span
                      className={
                        'text-xs uppercase tracking-widest ' +
                        (msg.auteur === 'client'
                          ? 'text-amber-300'
                          : msg.auteur === 'admin'
                            ? 'text-neutral-400'
                            : 'text-neutral-600')
                      }
                    >
                      {msg.auteur === 'client'
                        ? ticket.client.nom
                        : msg.auteur === 'admin'
                          ? 'Atelier'
                          : 'Système'}
                    </span>
                    <span className="text-xs text-neutral-600">
                      {new Date(msg.createdAt).toLocaleString('fr-FR', {
                        day: '2-digit',
                        month: '2-digit',
                        hour: '2-digit',
                        minute: '2-digit',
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
                placeholder="Votre réponse..."
                className="w-full bg-neutral-950 border border-neutral-800 text-neutral-300 text-sm p-3 placeholder:text-neutral-600 focus:border-neutral-600 focus:outline-none resize-none"
              />
              <div className="flex justify-end mt-2">
                <button className="px-4 py-2 text-sm bg-neutral-100 text-neutral-950 hover:bg-white transition-colors">
                  Envoyer
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="border border-neutral-800 bg-neutral-950/50 p-4">
            <h2 className="text-xs uppercase tracking-widest text-neutral-500 mb-3">
              Client
            </h2>
            <p className="text-neutral-200">{ticket.client.nom}</p>
            <p className="text-sm text-neutral-500 mt-1">{ticket.client.email}</p>
            <p className="text-sm text-neutral-500">{ticket.client.telephone}</p>
            <Link
              href={"/admin/clients/" + ticket.client.id}
              className="block mt-3 text-xs text-neutral-400 hover:text-neutral-200"
            >
              Voir la fiche client →
            </Link>
          </div>

          <div className="border border-neutral-800 bg-neutral-950/50 p-4">
            <h2 className="text-xs uppercase tracking-widest text-neutral-500 mb-3">
              Commande liée
            </h2>
            {ticket.commande ? (
              <Link
                href={"/admin/commandes/" + ticket.commande}
                className="text-sm text-neutral-300 hover:text-white"
              >
                {ticket.commande}
              </Link>
            ) : (
              <p className="text-sm text-neutral-600">Aucune commande liée</p>
            )}
          </div>

          <div className="border border-neutral-800 bg-neutral-950/50 p-4">
            <h2 className="text-xs uppercase tracking-widest text-neutral-500 mb-3">
              Notes internes
            </h2>
            <p className="text-sm text-neutral-400 leading-relaxed whitespace-pre-wrap">
              {ticket.notesInternes}
            </p>
          </div>

          <div className="border border-neutral-800 bg-neutral-950/50 p-4">
            <h2 className="text-xs uppercase tracking-widest text-neutral-500 mb-3">
              Actions
            </h2>
            <div className="space-y-2">
              <button className="w-full text-left px-3 py-2 text-sm border border-neutral-800 text-neutral-300 hover:border-neutral-600 transition-colors">
                Changer le statut
              </button>
              <button className="w-full text-left px-3 py-2 text-sm border border-neutral-800 text-neutral-300 hover:border-neutral-600 transition-colors">
                Assigner à un employé
              </button>
              <button className="w-full text-left px-3 py-2 text-sm border border-neutral-800 text-neutral-300 hover:border-neutral-600 transition-colors">
                Créer une commande depuis ce ticket
              </button>
              <button className="w-full text-left px-3 py-2 text-sm border border-red-900/50 text-red-300 hover:border-red-700 transition-colors">
                Fermer le ticket
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
