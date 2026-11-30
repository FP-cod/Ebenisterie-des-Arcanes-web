export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100">
      <aside className="fixed left-0 top-0 h-full w-64 border-r border-neutral-800 p-6">
        <p className="text-arcanes-brass text-xs tracking-widest uppercase mb-8">Admin</p>
        <nav className="space-y-4 text-sm">
          <a href="/admin" className="block hover:text-arcanes-brass">Tableau de bord</a>
          <a href="/admin/clients" className="block hover:text-arcanes-brass">Clients</a>
          <a href="/admin/commandes" className="block hover:text-arcanes-brass">Commandes</a>
          <a href="/admin/paiements" className="block hover:text-arcanes-brass">Paiements</a>
        </nav>
      </aside>
      <main className="ml-64 p-8">{children}</main>
    </div>
  );
}