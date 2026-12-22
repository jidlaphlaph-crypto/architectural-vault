import React, { useState } from 'react';
import {
  X, Link2, Plus, Trash2, Globe, Download,
  RotateCcw, Compass, Waves, Sparkles
} from 'lucide-react';

export default function ExtractHouseModal({
  onClose,
  onAddProperty,
  onExportJson,
  onResetDemo
}) {
  const [mode, setMode] = useState('manual');
  const [urlInput, setUrlInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');

  const [title, setTitle] = useState('');
  const [city, setCity] = useState('');
  const [neighborhood, setNeighborhood] = useState('');
  const [region, setRegion] = useState('North America');
  const [soldPrice, setSoldPrice] = useState('2850000');
  const [sqft, setSqft] = useState('4800');
  const [lotSize, setLotSize] = useState('0.85 Acres Private Compound');
  const [style, setStyle] = useState('Contemporary Architectural');
  const [primaryMaterial, setPrimaryMaterial] = useState('Architectural Concrete, Glass & Warm Oak');
  const [swimmingPool, setSwimmingPool] = useState('Heated Zero-Edge Saltwater Pool & Spa');
  const [compoundDetails, setCompoundDetails] = useState('Private gated motor court, landscaped perimeter, and smart security.');
  const [neighborhoodHighlights, setNeighborhoodHighlights] = useState('Quiet luxury residential enclave with quick access to dining and nature.');
  const [essentialsText, setEssentialsText] = useState('Infinity Pool, Gated Compound, Chef Kitchen, Smart Home, 3-Car Garage');
  const [worthItNote, setWorthItNote] = useState('');

  const [roomRows, setRoomRows] = useState([
    { id: 'r1', name: 'Exterior & Arrival', image: '' },
    { id: 'r2', name: 'Double-Height Great Room', image: '' },
    { id: 'r3', name: 'Chef Kitchen', image: '' },
    { id: 'r4', name: 'Pool & Outdoor Loggia', image: '' }
  ]);

  const fieldClass = 'w-full px-3 py-2 rounded-xl bg-black/20 border border-white/15 text-sm';
  const panelStyle = {
    background: 'var(--bg-card)',
    borderColor: 'var(--border-subtle)'
  };
  const accentStyle = {
    background: 'var(--accent-primary)',
    color: 'var(--accent-contrast)'
  };

  const addRoomRow = () => {
    setRoomRows(prev => [
      ...prev,
      {
        id: `r-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        name: `Room ${prev.length + 1}`,
        image: ''
      }
    ]);
  };

  const updateRoomRow = (id, field, val) => {
    setRoomRows(prev =>
      prev.map(r => r.id === id ? { ...r, [field]: val } : r)
    );
  };

  const removeRoomRow = (id) => {
    setRoomRows(prev => prev.length > 1
      ? prev.filter(r => r.id !== id)
      : prev
    );
  };

  const handleUrlExtract = async (e) => {
    e.preventDefault();

    let listingUrl;
    try {
      listingUrl = new URL(urlInput.trim());
      if (!['http:', 'https:'].includes(listingUrl.protocol)) {
        throw new Error('Invalid URL');
      }
    } catch {
      setStatusMsg('Enter a valid HTTP or HTTPS listing URL.');
      return;
    }

    setLoading(true);
    setStatusMsg('Extracting property metadata and gallery images...');

    try {
      const res = await fetch('/api/extract-url', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: listingUrl.href })
      });

      if (!res.ok) {
        throw new Error(`Extraction failed (${res.status})`);
      }

      const data = await res.json();

      if (data.title) setTitle(data.title);
      if (data.city) setCity(data.city);
      if (data.worthItNote) setWorthItNote(data.worthItNote);

      const images = Array.isArray(data.images)
        ? data.images.filter(img =>
            typeof img === 'string' && /^https?:\/\//i.test(img)
          )
        : [];

      if (images.length > 0) {
        const names = [
          'Exterior & Arrival',
          'Main Living Hall',
          'Kitchen & Dining',
          'Primary Suite',
          'Pool & Terrace',
          'Gallery View'
        ];

        setRoomRows(images.slice(0, 6).map((img, i) => ({
          id: `ext-${i}`,
          name: names[i] || `Gallery View ${i + 1}`,
          image: img
        })));
      }

      setMode('manual');
      setStatusMsg('Extraction complete. Review the details and room images before publishing.');
    } catch {
      setStatusMsg(
        'Automatic extraction is unavailable or blocked. ' +
        'You can still enter the property details and paste direct image URLs manually.'
      );
      setMode('manual');
    } finally {
      setLoading(false);
    }
  };

  const handleAutoDiscover = async () => {
    setLoading(true);
    setStatusMsg('Checking global architectural RSS feeds...');

    try {
      const res = await fetch('/api/auto-discover');

      if (!res.ok) {
        throw new Error(`Feed unavailable (${res.status})`);
      }

      const data = await res.json();
      const items = Array.isArray(data.items) ? data.items : [];

      if (items.length > 0) {
        if (typeof onAddProperty !== 'function') {
          throw new Error('Property import callback is missing.');
        }

        items.slice(0, 2).forEach(item => onAddProperty(item));

        setStatusMsg(
          `Imported ${Math.min(2, items.length)} architectural residences.`
        );
      } else {
        setStatusMsg('Feed checked. No new residences found.');
      }
    } catch {
      setStatusMsg(
        'Global discovery is unavailable. Check the /api/auto-discover ' +
        'backend endpoint or use the manual builder.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handlePublishHouse = (e) => {
    e.preventDefault();

    const validRooms = roomRows.filter(r => r.image.trim());

    if (!title.trim() || !city.trim() || validRooms.length === 0) {
      setStatusMsg(
        'Enter a house title, city and at least one room image URL.'
      );
      return;
    }

    if (validRooms.some(r => !/^https?:\/\//i.test(r.image.trim()))) {
      setStatusMsg('Room images must use HTTP or HTTPS URLs.');
      return;
    }

    const numericPrice = Number(soldPrice);
    const numericSqft = Number(sqft);

    if (
      !Number.isFinite(numericPrice) || numericPrice <= 0 ||
      !Number.isFinite(numericSqft) || numericSqft <= 0
    ) {
      setStatusMsg('Enter a valid positive price and living area.');
      return;
    }

    const roomsObj = {};
    const cols = Math.min(3, validRooms.length);
    const totalRows = Math.ceil(validRooms.length / cols);

    validRooms.forEach((r, idx) => {
      const col = idx % cols;
      const row = Math.floor(idx / cols);
      const neighbors = [];

      if (validRooms.length > 1) {
        const nextIdx = (idx + 1) % validRooms.length;

        neighbors.push({
          id: `nav-next-${idx}`,
          x: 68,
          y: 56,
          targetRoomId: `room_${nextIdx}`,
          label: `Walk to ${validRooms[nextIdx].name || `Room ${nextIdx + 1}`}`
        });
      }

      if (idx > 0 && validRooms.length > 2) {
        neighbors.push({
          id: `nav-prev-${idx}`,
          x: 28,
          y: 62,
          targetRoomId: `room_${idx - 1}`,
          label: `Back to ${validRooms[idx - 1].name || `Room ${idx}`}`
        });
      }

      roomsObj[`room_${idx}`] = {
        name: r.name.trim() || `Room ${idx + 1}`,
        image: r.image.trim(),
        floorPlanRect: {
          x: 8 + col * (84 / cols),
          y: 10 + row * (78 / totalRows),
          w: 80 / cols,
          h: 72 / totalRows
        },
        neighbors,
        materialPins: []
      };
    });

    const newProperty = {
      id: `custom-${Date.now()}`,
      title: title.trim(),
      city: city.trim(),
      neighborhood: neighborhood.trim() || city.trim(),
      region,
      soldPrice: numericPrice,
      downPaymentEst: Math.round(numericPrice * 0.2),
      soldYear: new Date().getFullYear(),
      sqft: numericSqft,
      lotSize: lotSize.trim() || 'Private Compound',
      pricePerSqft: Math.round(numericPrice / numericSqft),
      style: style.trim() || 'Modern Architectural',
      coordinates: 'Not specified',
      primaryMaterial: primaryMaterial.trim() || 'Glass, Stone & Hardwood',
      swimmingPool: swimmingPool.trim(),
      compoundDetails: compoundDetails.trim(),
      neighborhoodHighlights: neighborhoodHighlights.trim(),
      essentials: essentialsText.split(',').map(s => s.trim()).filter(Boolean),
      worthItNote: worthItNote.trim() ||
        `${style} residence in ${city} with ${validRooms.length} walkthrough spaces.`,
      heroImage: validRooms[0].image.trim(),
      entryRoomId: 'room_0',
      rooms: roomsObj
    };

    if (typeof onAddProperty !== 'function') {
      setStatusMsg('Unable to publish: onAddProperty callback is missing.');
      return;
    }

    onAddProperty(newProperty);
    onClose?.();
  };

  const renderField = (label, value, setter, placeholder = '', type = 'text') => (
    <label className="block space-y-1">
      <span className="text-xs font-semibold">{label}</span>
      <input
        type={type}
        value={value}
        onChange={e => setter(e.target.value)}
        placeholder={placeholder}
        className={fieldClass}
        min={type === 'number' ? 1 : undefined}
      />
    </label>
  );

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-3 md:p-6">
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Extract or build virtual walkthrough"
        className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl border p-5 md:p-6 shadow-2xl space-y-5"
        style={{
          background: 'var(--bg-surface)',
          borderColor: 'var(--border-subtle)',
          color: 'var(--text-primary)'
        }}
      >
        <div className="flex items-center justify-between pb-3 border-b" style={{ borderColor: 'var(--border-subtle)' }}>
          <div className="flex items-center gap-2">
            <Compass size={20} style={{ color: 'var(--accent-primary)' }} />
            <h2 className="text-lg font-bold">Extract or Build Virtual Walkthrough</h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-2 rounded-xl hover:bg-white/10"
          >
            <X size={20} />
          </button>
        </div>

        <p className="text-sm opacity-75">
          Build a multi-room walkthrough, extract a listing or discover global homes.
        </p>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setMode('manual')}
            className="px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-2"
            style={mode === 'manual' ? accentStyle : panelStyle}
          >
            <Plus size={15} />
            Multi-Room Builder
          </button>

          <button
            type="button"
            onClick={() => setMode('url')}
            className="px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-2"
            style={mode === 'url' ? accentStyle : panelStyle}
          >
            <Link2 size={15} />
            Auto-Extract URL
          </button>

          <button
            type="button"
            onClick={handleAutoDiscover}
            disabled={loading}
            className="px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-2 border disabled:opacity-50"
            style={panelStyle}
          >
            <Globe size={15} />
            Auto-Discover Global Feed
          </button>
        </div>

        {statusMsg && (
          <div
            role="status"
            className="p-3 rounded-xl text-sm border"
            style={{ ...panelStyle, borderColor: 'var(--accent-primary)' }}
          >
            {statusMsg}
          </div>
        )}

        {mode === 'url' && (
          <form onSubmit={handleUrlExtract} className="space-y-3 p-4 rounded-2xl border" style={panelStyle}>
            <label className="block text-sm font-semibold" htmlFor="listing-url">
              Paste Listing or Architecture URL
            </label>

            <input
              id="listing-url"
              type="url"
              required
              placeholder="https://example.com/property"
              value={urlInput}
              onChange={e => setUrlInput(e.target.value)}
              className={fieldClass}
            />

            <button
              type="submit"
              disabled={loading}
              className="px-4 py-2.5 rounded-xl text-sm font-bold flex items-center gap-2 disabled:opacity-50"
              style={accentStyle}
            >
              <Sparkles size={16} />
              {loading ? 'Extracting...' : 'Extract Listing'}
            </button>
          </form>
        )}

        {mode === 'manual' && (
          <form onSubmit={handlePublishHouse} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {renderField('House Title *', title, setTitle, 'Clifton Glass Cantilever')}
              {renderField('City & Country *', city, setCity, 'Nairobi, Kenya')}
              {renderField('Neighborhood / Enclave', neighborhood, setNeighborhood, 'Karen')}
              {renderField('Architectural Style', style, setStyle)}
              {renderField('Sold Price (USD)', soldPrice, setSoldPrice, '', 'number')}
              {renderField('Living Area (Sq Ft)', sqft, setSqft, '', 'number')}
              {renderField('Lot / Compound Size', lotSize, setLotSize)}
              {renderField('Primary Materials', primaryMaterial, setPrimaryMaterial)}

              <label className="block space-y-1">
                <span className="text-xs font-semibold">Region</span>
                <select
                  value={region}
                  onChange={e => setRegion(e.target.value)}
                  className={fieldClass}
                >
                  {['North America', 'South America', 'Africa', 'Europe', 'Asia', 'Oceania'].map(r => (
                    <option key={r} value={r}>{r}</option>
                  ))}
                </select>
              </label>
            </div>

            <div className="p-4 rounded-2xl border space-y-3" style={panelStyle}>
              <h3 className="font-bold flex items-center gap-2">
                <Waves size={18} />
                Pool, Compound & Neighborhood
              </h3>

              {renderField('Swimming Pool & Wellness', swimmingPool, setSwimmingPool)}
              {renderField('Compound & Security Details', compoundDetails, setCompoundDetails)}
              {renderField('Neighborhood Highlights', neighborhoodHighlights, setNeighborhoodHighlights)}
              {renderField('Essentials (comma-separated)', essentialsText, setEssentialsText)}
              {renderField('Why This House Was Worth It', worthItNote, setWorthItNote)}
            </div>

            <div className="p-4 rounded-2xl border space-y-3" style={panelStyle}>
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-bold text-sm">
                  Walkthrough Rooms ({roomRows.length})
                </h3>

                <button
                  type="button"
                  onClick={addRoomRow}
                  className="px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-1"
                  style={accentStyle}
                >
                  <Plus size={14} />
                  Add Room
                </button>
              </div>

              <p className="text-xs opacity-70">
                Paste direct image URLs. Empty image rows are ignored when publishing.
              </p>

              {roomRows.map((row, index) => (
                <div key={row.id} className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-semibold">{index + 1}.</span>

                  <input
                    value={row.name}
                    onChange={e => updateRoomRow(row.id, 'name', e.target.value)}
                    placeholder="Room name"
                    aria-label={`Room ${index + 1} name`}
                    className="flex-1 min-w-32 px-3 py-2 rounded-xl bg-black/20 border border-white/15 text-sm"
                  />

                  <input
                    type="url"
                    value={row.image}
                    onChange={e => updateRoomRow(row.id, 'image', e.target.value)}
                    placeholder="https://example.com/photo.jpg"
                    aria-label={`Room ${index + 1} image URL`}
                    className="flex-1 min-w-40 px-3 py-2 rounded-xl bg-black/20 border border-white/15 text-sm"
                  />

                  {roomRows.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeRoomRow(row.id)}
                      aria-label={`Remove room ${index + 1}`}
                      className="p-2 rounded-lg text-rose-400 hover:bg-rose-500/15"
                    >
                      <Trash2 size={16} />
                    </button>
                  )}
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t" style={{ borderColor: 'var(--border-subtle)' }}>
              <div className="flex flex-wrap gap-2">
                {onExportJson && (
                  <button
                    type="button"
                    onClick={onExportJson}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border"
                    style={{ borderColor: 'var(--border-subtle)' }}
                  >
                    <Download size={14} />
                    Export JSON
                  </button>
                )}

                {onResetDemo && (
                  <button
                    type="button"
                    onClick={() => {
                      if (window.confirm('Reset demo data? This may overwrite your saved properties.')) {
                        onResetDemo();
                        setStatusMsg('Demo data reset.');
                      }
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border text-amber-400"
                    style={{ borderColor: 'var(--border-subtle)' }}
                  >
                    <RotateCcw size={14} />
                    Reset Demo Data
                  </button>
                )}
              </div>

              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl text-sm font-bold shadow-lg"
                style={accentStyle}
              >
                Create & Publish Walkthrough
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
