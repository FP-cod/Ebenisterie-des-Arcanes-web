import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Footer from '@/components/Footer';

interface Essence {
  id: string;
  nom: string;
  couleur: string;
  description: string;
  disponible: boolean;
  defaut?: boolean;
}

interface Texture {
  id: string;
  nom: string;
  description: string;
  disponible: boolean;
  defaut?: boolean;
}

interface Textile {
  id: string;
  nom: string;
  couleur: string;
  description: string;
  disponible: boolean;
  defaut?: boolean;
}

interface Cuir {
  id: string;
  nom: string;
  couleur: string;
  description: string;
  disponible: boolean;
  defaut?: boolean;
}

interface Materiaux {
  essences: Essence[];
  textures: Texture[];
  textiles: Textile[];
  cuirs: Cuir[];
}

const MATERIAUX_URL = 'https://raw.githubusercontent.com/FP-cod/Design-ebeniste/main/parametres/materiaux.json';

export default function ConfigurateurPage() {
  const [materiaux, setMateriaux] = useState<Materiaux | null>(null);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState<string | null>(null);

  const [essence, setEssence] = useState<Essence | null>(null);
  const [texture, setTexture] = useState<Texture | null>(null);
  const [textile, setTextile] = useState<Textile | null>(null);
  const [cuir, setCuir] = useState<Cuir | null>(null);
  const [etape, setEtape] = useState(0);

  useEffect(() => {
    fetch(MATERIAUX_URL)
      .then((res) => {
        if (!res.ok) throw new Error('Impossible de charger les matériaux.');
        return res.json();
      })
      .then((data: Materiaux) => {
        setMateriaux(data);
        setEssence(data.essences.find((e) => e.defaut) || data.essences[0]);
        setTexture(data.textures.find((t) => t.defaut) || data.textures[0]);
        setTextile(data.textiles.find((t) => t.defaut) || data.textiles[0]);
        setCuir(data.cuirs.find((c) => c.defaut) || data.cuirs[0]);
        setChargement(false);
      })
      .catch((err) => {
        setErreur(err.message);
        setChargement(false);
      });
  }, []);

  if (chargement) {
    return (
      <main className="min-h-screen bg-[var(--bg)] text-[var(--text)] flex items-center justify-center">
        <p className="text-[var(--muted)] tracking-widest uppercase text-sm">Chargement des matériaux…</p>
      </main>
    );
  }

  if (erreur || !materiaux || !essence || !texture || !textile || !cuir) {
    return (
      <main className="min-h-screen bg-[var(--bg)] text-[var(--text)] flex items-center justify-center">
        <p className="text-[var(--muted)]">{erreur || 'Données indisponibles.'}</p>
      </main>
    );
  }

  const etapes = [
    { titre: 'Essence de bois', items: materiaux.essences, selection: essence, set: setEssence },
    { titre: 'Finition', items: materiaux.textures, selection: texture, set: setTexture },
    { titre: 'Textile', items: materiaux.textiles, selection: textile, set: setTextile },
    { titre: 'Cuir', items: materiaux.cuirs, selection: cuir, set: setCuir },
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
