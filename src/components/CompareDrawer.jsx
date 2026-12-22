import React from 'react';
import { X, Scale, MapPin, Compass } from 'lucide-react';

export default function CompareDrawer({ items, onClose, onRemove, onStepInside }) {
  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm">
      <div
        className="h-full w-full max-w-3xl overflow-y-auto border-l p-6 shadow-2xl"
        style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
      >
        <div className="mb-5 flex items-center justify-between border-b pb-4" style={{ borderColor: 'var(--border-subtle)' }}>
          <div className="flex items-center gap-2">
            <Scale size={18} style={{ color: 'var(--accent-primary)' }} />
            <h2 className="text-lg font-bold">Compare Sold Metrics ({items.length}/3)</h2>
          </div>
          <button onClick={onClose} className="rounded-xl p-2 hover:bg-white/10">
            <X size={18} />
          </button>
        </div>

        {items.length === 0 ? (
          <p className="text-sm opacity-75">
            Pin up to 3 sold properties from the gallery to compare prices, materials, and value metrics side-by-side.
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {items.map((p) => (
              <div
                key={p.id}
                className="flex flex-col justify-between space-y-3 rounded-2xl border p-4"
                style={{ background: 'var(--bg-card)', borderColor: 'var(--border-subtle)' }}
              >
                <div>
                  <div className="mb-2 flex items-start justify-between gap-2">
                    <h3 className="text-sm font-bold leading-snug">{p.title}</h3>
                    <button onClick={() => onRemove(p.id)} className="text-xs opacity-60 hover:opacity-100">
                      <X size={14} />
                    </button>
                  </div>
                  <p className="mb-3 flex items-center gap-1 text-xs opacity-75">
                    <MapPin size={12} /> {p.city}
                  </p>
                  <div className="space-y-2 text-xs">
                    <div className="rounded-xl bg-black/15 p-2.5">
                      <span className="block opacity-65">Sold Price</span>
                      <span className="text-base font-bold" style={{ color: 'var(--accent-primary)' }}>
                        ${p.soldPrice.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex justify-between border-b border-white/10 py-1">
                      <span className="opacity-65">Price / Sq Ft</span>
                      <span className="font-semibold">${p.pricePerSqft}</span>
                    </div>
                    <div className="flex justify-between border-b border-white/10 py-1">
                      <span className="opacity-65">Est. 20% Down</span>
                      <span className="font-semibold">
                        ${(p.downPaymentEst || Math.round(p.soldPrice * 0.2)).toLocaleString()}
                      </span>
                    </div>
                    <div className="flex justify-between border-b border-white/10 py-1">
                      <span className="opacity-65">Area</span>
                      <span className="font-semibold">{p.sqft.toLocaleString()} sqft</span>
                    </div>
                    <div className="py-1">
                      <span className="block opacity-65">Style & Material</span>
                      <span className="font-medium">{p.style} — {p.primaryMaterial}</span>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => { onClose(); onStepInside(p); }}
                  className="flex w-full items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-bold"
                  style={{ background: 'var(--accent-primary)', color: 'var(--accent-contrast)' }}
                >
                  <Compass size={14} /> Step Inside
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
