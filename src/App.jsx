import React, { useState, useEffect } from 'react';
import { Compass, Globe, Plus, Scale, Sun, Moon, Check } from 'lucide-react';
import { INITIAL_PROPERTIES } from './data/properties';
import WalkthroughViewer from './components/WalkthroughViewer';
import CompareDrawer from './components/CompareDrawer';
import ExtractHouseModal from './components/ExtractHouseModal';

const STORAGE_KEY = 'archvault_properties_v3';
const THEME_KEY = 'archvault_theme';

export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem(THEME_KEY) || 'dark');
  const [properties, setProperties] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : INITIAL_PROPERTIES;
    } catch {
      return INITIAL_PROPERTIES;
    }
  });
  const [region, setRegion] = useState('All');
  const [activeWalkthroughId, setActiveWalkthroughId] = useState(null);
  const [compareIds, setCompareIds] = useState(['nashville-forest-estate', 'nairobi-karen-villa']);
  const [showCompare, setShowCompare] = useState(false);
  const [showExtract, setShowExtract] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(THEME_KEY, theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(properties));
  }, [properties]);

  const regions = ['All', 'North America', 'Africa', 'Europe', 'Asia'];
  const filtered = region === 'All' ? properties : properties.filter((p) => p.region === region);
  const activeProperty = properties.find((p) => p.id === activeWalkthroughId);
  const compareItems = properties.filter((p) => compareIds.includes(p.id));

  const toggleCompare = (id) => {
    setCompareIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : prev.length < 3 ? [...prev, id] : [...prev.slice(1), id]
    );
  };

  const handleUpdateProperty = (updated) => {
    setProperties((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
  };

  const handleAddProperty = (newProp) => {
    setProperties((prev) => [newProp, ...prev]);
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(properties, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'archvault-sold-properties.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex min-h-screen flex-col" style={{ background: 'var(--bg-backdrop)', color: 'var(--text-primary)' }}>
      <header
        className="sticky top-0 z-20 border-b px-4 py-3 backdrop-blur-md md:px-8"
        style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
      >
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div
              className="flex h-9 w-9 items-center justify-center rounded-xl text-sm font-black shadow"
              style={{ background: 'var(--accent-primary)', color: 'var(--accent-contrast)' }}
            >
              AV
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-base font-bold tracking-wider">ARCHVAULT</span>
                <span
                  className="rounded-full border px-2 py-0.5 text-[10px] font-semibold"
                  style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-muted)' }}
                >
                  Curated by Jidlaph
                </span>
              </div>
              <p className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                Global Sold Architecture & Virtual Walkthroughs
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {regions.map((r) => (
              <button
                key={r}
                onClick={() => setRegion(r)}
                className="whitespace-nowrap rounded-xl px-3 py-1.5 text-xs font-semibold transition"
                style={
                  region === r
                    ? { background: 'var(--accent-primary)', color: 'var(--accent-contrast)' }
                    : { background: 'transparent', color: 'var(--text-muted)' }
                }
              >
                {r}
              </button>
            ))}
            <button
              onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
              className="rounded-xl border p-2 transition"
              style={{ borderColor: 'var(--border-subtle)', background: 'var(--bg-card)' }}
              title="Toggle Dark Charcoal / Light Cream Theme"
            >
              {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
            </button>
            <button
              onClick={() => setShowCompare(true)}
              className="inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition"
              style={{ borderColor: 'var(--border-subtle)', background: 'var(--bg-card)' }}
            >
              <Scale size={14} /> Compare ({compareItems.length})
            </button>
            <button
              onClick={() => setShowExtract(true)}
              className="inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold shadow transition"
              style={{ background: 'var(--accent-primary)', color: 'var(--accent-contrast)' }}
            >
              <Plus size={14} /> Extract / Add House
            </button>
          </div>
        </div>
      </header>

      <div
        className="flex items-center gap-3 overflow-x-auto border-b px-4 py-2 text-xs md:px-8"
        style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
      >
        <span className="inline-flex shrink-0 items-center gap-1.5 font-semibold" style={{ color: 'var(--accent-primary)' }}>
          <Globe size={13} /> VERIFIED SOLD LOCATIONS:
        </span>
        {properties.map((p) => (
          <button
            key={p.id}
            onClick={() => setActiveWalkthroughId(p.id)}
            className="inline-flex shrink-0 items-center gap-2 rounded-lg border px-2.5 py-1 transition hover:opacity-85"
            style={{ borderColor: 'var(--border-subtle)', background: 'var(--bg-card)' }}
          >
            <span>{p.city}</span>
            <span className="opacity-60">{p.coordinates}</span>
            <span className="font-bold" style={{ color: 'var(--accent-primary)' }}>${p.pricePerSqft}/sqft</span>
          </button>
        ))}
      </div>

      <main className="mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 gap-5 p-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((p) => {
          const isCompared = compareIds.includes(p.id);
          const roomCount = Object.keys(p.rooms || {}).length;
          return (
            <article
              key={p.id}
              className="flex flex-col justify-between overflow-hidden rounded-2xl border shadow-lg transition-transform hover:-translate-y-1"
              style={{ background: 'var(--bg-card)', borderColor: 'var(--border-subtle)' }}
            >
              <div className="arch-fallback relative h-40">
                <img
                  src={p.heroImage}
                  alt={p.title}
                  onError={(e) => { e.currentTarget.style.display = 'none'; }}
                  className="h-full w-full object-cover"
                />
                <span className="absolute left-3 top-3 rounded-full bg-black/75 px-2.5 py-1 text-[10px] font-bold text-[#D8CBB3]">
                  SOLD ${p.soldPrice.toLocaleString()}
                </span>
                <span className="absolute bottom-3 left-3 rounded-full bg-black/70 px-2.5 py-0.5 text-[10px] text-white">
                  {roomCount} Rooms
                </span>
                <button
                  onClick={() => toggleCompare(p.id)}
                  className="absolute right-3 top-3 rounded-full bg-black/70 p-2 text-white transition hover:bg-black"
                  title="Pin to Compare Sold Metrics"
                >
                  {isCompared ? <Check size={14} className="text-[#D8CBB3]" /> : <Scale size={14} />}
                </button>
              </div>
              <div className="flex flex-1 flex-col justify-between p-4">
                <div>
                  <p className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                    {p.city} • {p.style}
                  </p>
                  <h2 className="mt-0.5 text-sm font-bold">{p.title}</h2>
                  <div className="mt-1.5 flex items-center justify-between text-xs opacity-80">
                    <span>Est. 20% Down: ${(p.downPaymentEst || Math.round(p.soldPrice * 0.2)).toLocaleString()}</span>
                    <span className="font-semibold">${p.pricePerSqft}/sqft</span>
                  </div>
                  <p className="mt-2 line-clamp-2 text-xs" style={{ color: 'var(--text-muted)' }}>
                    {p.worthItNote}
                  </p>
                </div>
                <button
                  onClick={() => setActiveWalkthroughId(p.id)}
                  className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl py-2.5 text-xs font-bold transition hover:opacity-90"
                  style={{ background: 'var(--accent-primary)', color: 'var(--accent-contrast)' }}
                >
                  <Compass size={14} /> Step Inside Walkthrough
                </button>
              </div>
            </article>
          );
        })}
      </main>

      {activeProperty && (
        <WalkthroughViewer
          property={activeProperty}
          onClose={() => setActiveWalkthroughId(null)}
          onUpdateProperty={handleUpdateProperty}
        />
      )}
      {showCompare && (
        <CompareDrawer
          items={compareItems}
          onClose={() => setShowCompare(false)}
          onRemove={toggleCompare}
          onStepInside={(prop) => setActiveWalkthroughId(prop.id)}
        />
      )}
      {showExtract && (
        <ExtractHouseModal
          onClose={() => setShowExtract(false)}
          onAddProperty={handleAddProperty}
          onExportJson={handleExportJson}
          onResetDemo={() => {
            setProperties(INITIAL_PROPERTIES);
            localStorage.removeItem(STORAGE_KEY);
          }}
        />
      )}
    </div>
  );
}


