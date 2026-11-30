import Link from 'next/link';

const mockTickets = [
  {
    id: '1a2b3c4d-5e6f-7a8b-9c0d-1e2f3a4b5c6d',
    client: 'Marie Dupont',
    email: 'marie.dupont@example.com',
    sujet: 'Question sur le délai de livraison Opale banquette',
    statut: 'ouvert' as const,
    priorite: 'normale' as const,
    commande: 'CMD-2026-0142',
    messages: 3,
    nonLus: 1,
    createdAt: '2026-11-28T14:30:00Z',
    updatedAt: '2026-11-30T09:15:00Z',
  },
  {
    id: '2b3c4d5e-6f7a-8b9c-0d1e-2f3a4b5c6d7e',
    client: 'Jean Martin',
    email: 'jean.martin@example.com',
    sujet: 'Devis sur mesure Magnétite harnais sur mesure taille XL',
    statut: 'en_cours' as const,
    priorite: 'haute' as const,
    commande: null,
    messages: 7,
    nonLus: 2,
    createdAt: '2026-11-25T10:00:00Z',
    updatedAt: '2026-11-30T11:42:00Z',
  },
  {
    id: '3c4d5e6f-7a8b-9c0d-1e2f-3a4b5c6d7e8f',
    client: 'Sophie Bernard',
    email: 'sophie.bernard@example.com',
    sujet: 'Acompte commande Émeraude fauteuil livré incomplet',
    statut: 'en_attente' as const,
    priorite: 'urgente' as const,
    commande: 'CMD-2026-0138',
    messages: 5,
    nonLus: 0,
    createdAt: '2026-11-22T16:20:00Z',
    updatedAt: '2026-11-29T18:00:00Z',
  },
  {
    id: '4d5e6f7a-8b9c-0d1e-2f3a-4b5c6d7e8f9a',
    client: 'Lucas Petit',
    email: 'lucas.petit@example.com',
    sujet: 'Demande de rendez-vous sur-mesure Obsidienne salle de jeux dédiée',
    statut: 'resolu' as const,
    priorite: 'normale' as const,
    commande: null,
    messages: 4,
    nonLus: 0,
    createdAt: '2026-11-20T08:45:00Z',
    updatedAt: '2026-11-27T15:30:00Z',
  },
];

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

const prioriteColors: Record<string, string> = {
  basse: 'text-neutral-500',
  normale: 'text-neutral-300',
  haute: 'text-orange-300',
  urgente: 'text-red-300 font-medium',
};

export default function TicketsPage() {
  const counts = {
    ouvert: mockTickets.filter((t) => t.statut === 'ouvert').length,
    en_cours: mockTickets.filter((t) => t.statut === 'en_cours').length,
    en_attente: mockTickets.filter((t) => t.statut === 'en_attente').length,
    resolu: mockTickets.filter((t) => t.statut === 'resolu').length,
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-light text-neutral-100 tracking-wide">Tickets</h1>
          <p className="text-sm text-neutral-500 mt-1">
            {mockTickets.length} tickets au total
          </p>
        </div>
        <button className="px-4 py-2 text-sm border border-neutral-700 text-neutral-300 hover:border-neutral-500 hover:text-neutral-100 transition-colors">
          + Nouveau ticket
        </button>
      </div>

      <div className="grid grid-cols-4 gap-4">
        {Object.entries(counts).map(([key, value]) => (
          <div
            key={key}
            className="border border-neutral-800 bg-neutral-950/50 p-4"
          >
            <p className="text-xs uppercase tracking-widest text-neutral-500">
              {statutLabels[key]}
            </p>
            <p className="text-2xl text-neutral-100 mt-1 font-light">{value}</p>
          </div>
        ))}
      </div>

      <div className="border border-neutral-800">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-neutral-800 text-left text-xs uppercase tracking-widest text-neutral-500">
              <th className="px-4 py-3 font-normal">Client</th>
              <th className="px-4 py-3 font-normal">Sujet</th>
              <th className="px-4 py-3 font-normal">Statut</th>
              <th className="px-4 py-3 font-normal">Priorité</th>
              <th className="px-4 py-3 font-normal">Commande</th>
              <th className="px-4 py-3 font-normal">Messages</th>
              <th className="px-4 py-3 font-normal">Mis à jour</th>
            </tr>
          </thead>
          <tbody>
            {mockTickets.map((ticket) => (
              <tr
                key={ticket.id}
                className="border-b border-neutral-900 hover:bg-neutral-950/80 transition-colors"
              >
                <td className="px-4 py-3">
                  <Link
                    href={"/admin/tickets/" + ticket.id}
                    className="block"
                  >
                    <span className="text-neutral-200 hover:text-white">
                      {ticket.client}
                    </span>
                    <span className="block text-xs text-neutral-600">
                      {ticket.email}
                    </span>
                  </Link>
                </td>
                <td className="px-4 py-3">
                  <Link href={"/admin/tickets/" + ticket.id} className="block">
                    <span className="text-neutral-300">{ticket.sujet}</span>
                  </Link>
                </td>
                <td className="px-4 py-3">
                  <span
                    className={
                      'inline-block px-2 py-0.5 text-xs border rounded ' +
                      statutColors[ticket.statut]
                    }
                  >
                    {statutLabels[ticket.statut]}
                  </span>
                </td>
                <td className={"px-4 py-3 " + prioriteColors[ticket.priorite]}>
                  {ticket.priorite}
                </td>
                <td className="px-4 py-3 text-neutral-500 text-xs">
                  {ticket.commande || '—'}
                </td>
                <td className="px-4 py-3">
                  <span className="text-neutral-400">{ticket.messages}</span>
                  {ticket.nonLus > 0 && (
                    <span className="ml-2 inline-block w-2 h-2 rounded-full bg-amber-400" />
                  )}
                </td>
                <td className="px-4 py-3 text-neutral-600 text-xs">
                  {new Date(ticket.updatedAt).toLocaleDateString('fr-FR', {
                    day: '2-digit',
                    month: '2-digit',
                  })}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
