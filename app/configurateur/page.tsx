import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Footer from '@/components/Footer';

const essences = [
  { id: 'noyer', nom: 'Noyer', couleur: '#5c4033' },
  { id: 'chene', nom: 'Chêne', couleur: '#c4a574' },
  { id: 'frene', nom: 'Frêne', couleur: '#e8dcc8' },
  { id: 'ebene', nom: 'Ébène', couleur: '#1a1a1a' },
  { id: 'merisier', nom: 'Merisier', couleur: '#a0522d' },
];

const textures = [
  { id: 'mat', nom: 'Mat', description: 'Surface douce, sans reflet' },
  { id: 'satine', nom: 'Satiné', description: 'Léger lustre, toucher soyeux' },
  { id: 'huile', nom: 'À l'huile', description: 'Grain visible, chaleur naturelle' },
  { id: 'cire', nom: 'À la cire', description: 'Doux, légèrement brillant' },
];

const textiles = [
  { id: 'velours-vert', nom: 'Velours vert', couleur: '#2d4a3e' },
  { id: 'lin-beige', nom: 'Lin beige', couleur: '#d4c4a8' },
  { id: 'cuir-noir', nom: 'Cuir noir', couleur: '#1a1a1a' },
  { id: 'laine-grise', nom: 'Laine grise', couleur: '#8a8a8a' },
  { id: 'soie-bordeaux', nom: 'Soie bordeaux', couleur: '#6b2d3c' },
];

const cuirs = [
  { id: 'cuir-cognac', nom: 'Cuir cognac', couleur: '#8b5a2b' },
  { id: 'cuir-noir', nom: 'Cuir noir', couleur: '#1a1a1a' },
  { id: 'cuir-olive', nom: 'Cuir olive', couleur: '#556b2f' },
  { id: 'cuir-ecarlate', nom: 'Cuir écarlate', couleur: '#9b2335' },
];

export default function ConfigurateurPage() {
  const [essence, setEssence] = useState(essences[0]);
  const [texture, setTexture] = useState(textures[0]);
  const [textile, setTextile] = useState(textiles[0]);
  const [cuir, setCuir] = useState(cuirs[0]);
  const [etape, setEtape] = useState(0);

  const etapes = [
    { titre: 'Essence de bois', items: essences, selection: essence, set: setEssence, type: 'couleur' },
    { titre: 'Finition', items: textures, selection: texture, set: setTexture, type: 'texture' },
    { titre: 'Textile', items: textiles, selection: textile, set: setTextile, type: 'couleur' },
    { titre: 'Cuir', items: cuirs, selection: cuir, set: setCuir, type: 'couleur' },
  ];

  const etapeActuelle = etapes[etape];

  return (
    <main className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <header className="border-b border-[var(--border)] py-8 px-6">
        <Link href="/accueil" className="inline-block">
          <Image src="/logo.jpg" alt="L'Ébénisterie des Arcanes" width={80} height={80} className="mx-auto" />
        </Link>
        <h1 className="font-serif text-3xl text-center mt-6 tracking-wide">Configurateur</h1>
        <p className="text-center text-[var(--muted)] mt-2 text-sm tracking-widest uppercase">Composez votre meuble</p>
      </header>

      <div className="max-w-6xl mx-auto py-16 px-6 grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div className="flex flex-col items-center justify-center">
          <div
            className="w-full max-w-md aspect-square border border-[var(--border)] relative overflow-hidden"
            style={{
              background: `linear-gradient(135deg, ${essence.couleur} 0%, ${essence.couleur}dd 100%)`,
            } as React.CSSProperties}
          >
            <div
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage: texture.id === 'mat' ? 'none' : texture.id === 'satine' ? 'linear-gradient(45deg, transparent 40%, rgba(255,255,255,0.1) 50%, transparent 60%)' : texture.id === 'huile' ? 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.03) 2px, rgba(0,0,0,0.03) 4px)' : 'radial-gradient(circle at 30% 30%, rgba(255,255,255,0.15) 0%, transparent 50%)',
              } as React.CSSProperties}
            />
            <div className="absolute bottom-8 left-8 right-8 h-16 rounded-t-lg" style={{ backgroundColor: textile.couleur }} />
            <div className="absolute bottom-0 left-0 right-0 h-8" style={{ backgroundColor: cuir.couleur }} />
          </div>
          <div className="mt-8 text-center space-y-1">
            <p className="text-sm text-[var(--muted)]">{essence.nom} · {texture.nom}</p>
            <p className="text-sm text-[var(--muted)]">{textile.nom} · {cuir.nom}</p>
          </div>
        </div>

        <div>
          <div className="flex gap-2 mb-8">
            {etapes.map((e, i) => (
              <button
                key={i}
                onClick={() => setEtape(i)}
                className={`flex-1 py-2 text-xs tracking-widest uppercase transition-colors ${i === etape ? 'border-b border-[var(--accent)] text-[var(--accent)]' : 'border-b border-[var(--border)] text-[var(--muted)] hover:text-[var(--text)]'}`}
              >
                {e.titre}
              </button>
            ))}
          </div>

          <h2 className="font-serif text-2xl mb-8">{etapeActuelle.titre}</h2>

          <div className="grid grid-cols-2 gap-4">
            {etapeActuelle.items.map((item) => (
              <button
                key={item.id}
                onClick={() => etapeActuelle.set(item)}
                className={`p-6 border text-left transition-all ${etapeActuelle.selection.id === item.id ? 'border-[var(--accent)]' : 'border-[var(--border)] hover:border-[var(--muted)]'}`}
              >
                <div className="flex items-center gap-4">
                  <div
                    className="w-10 h-10 rounded-full border border-[var(--border)]"
                    style={{ backgroundColor: (item as any).couleur } as React.CSSProperties}
                  />
                  <div>
                    <p className="font-serif text-lg">{item.nom}</p>
                    {(item as any).description && (
                      <p className="text-xs text-[var(--muted)] mt-1">{(item as any).description}</p>
                    )}
                  </div>
                </div>
              </button>
            ))}
          </div>

          <div className="mt-12 flex justify-between">
            <button
              onClick={() => setEtape(Math.max(0, etape - 1))}
              disabled={etape === 0}
              className="px-8 py-3 border border-[var(--border)] text-[var(--muted)] uppercase tracking-[0.3em] text-sm transition-all disabled:opacity-30 hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              Précédent
            </button>
            {etape < etapes.length - 1 ? (
              <button
                onClick={() => setEtape(etape + 1)}
                className="px-8 py-3 border border-[var(--accent)] text-[var(--accent)] uppercase tracking-[0.3em] text-sm transition-all hover:bg-[var(--accent)] hover:text-[var(--bg)]"
              >
                Suivant
              </button>
            ) : (
              <Link
                href="/sur-mesure"
                className="px-8 py-3 border border-[var(--accent)] text-[var(--accent)] uppercase tracking-[0.3em] text-sm transition-all hover:bg-[var(--accent)] hover:text-[var(--bg)]"
              >
                Passer au sur-mesure
              </Link>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
