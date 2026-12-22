import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X, Compass, Sparkles, ZoomIn, ZoomOut, Edit3, Info,
  Navigation, MapPin, Waves, Trees, ShieldCheck
} from 'lucide-react';
import FloorPlanMiniMap from './FloorPlanMiniMap';

export default function WalkthroughViewer({ property, onClose, onUpdateProperty }) {
  const roomIds = Object.keys(property.rooms || {});
  const [activeRoomId, setActiveRoomId] = useState(property.entryRoomId || roomIds[0]);
  const [zoom, setZoom] = useState(1);
  const [editMode, setEditMode] = useState(false);
  const [showSpecs, setShowSpecs] = useState(false);
  const [specsTab, setSpecsTab] = useState('value');
  const [activeMaterial, setActiveMaterial] = useState(null);
  const [pendingPin, setPendingPin] = useState(null);
  const [pinType, setPinType] = useState('neighbor');
  const [pinLabel, setPinLabel] = useState('');
  const [pinNote, setPinNote] = useState('');
  const [pinTarget, setPinTarget] = useState('');
  const [imgError, setImgError] = useState(false);
  const [isPortrait, setIsPortrait] = useState(false);

  const stageRef = useRef(null);
  const room = property.rooms[activeRoomId] || Object.values(property.rooms)[0];
  const roomEntries = Object.entries(property.rooms || {});

  useEffect(() => {
    setImgError(false);
    setActiveMaterial(null);
    (room?.neighbors || []).forEach((n) => {
      const target = property.rooms[n.targetRoomId];
      if (target?.image) {
        const pre = new Image();
        pre.src = target.image;
      }
    });
  }, [activeRoomId, property, room]);

  const handleStageClick = (e) => {
    if (!editMode || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const x = Math.round(((e.clientX - rect.left) / rect.width) * 100);
    const y = Math.round(((e.clientY - rect.top) / rect.height) * 100);
    setPendingPin({ x, y });
    setPinLabel('');
    setPinNote('');
    setPinTarget(roomIds.find((id) => id !== activeRoomId) || roomIds[0]);
  };

  const handleSavePin = (e) => {
    e.preventDefault();
    if (!pendingPin || !pinLabel.trim()) return;
    const updated = structuredClone(property);
    const currentRoom = updated.rooms[activeRoomId];
    if (pinType === 'neighbor') {
      currentRoom.neighbors = currentRoom.neighbors || [];
      currentRoom.neighbors.push({
        id: `nav-${Date.now()}`,
        x: pendingPin.x,
        y: pendingPin.y,
        targetRoomId: pinTarget,
        label: pinLabel.trim(),
      });
    } else {
      currentRoom.materialPins = currentRoom.materialPins || [];
      currentRoom.materialPins.push({
        id: `mat-${Date.now()}`,
        x: pendingPin.x,
        y: pendingPin.y,
        title: pinLabel.trim(),
        note: pinNote.trim() || 'Custom architectural detail.',
      });
    }
    onUpdateProperty(updated);
    setPendingPin(null);
  };

  return (
    <div className="fixed inset-0 z-50 flex select-none flex-col bg-[#121210] text-white">
      {/* Compact Header */}
      <div className="z-20 flex flex-wrap items-center justify-between gap-2 border-b border-white/15 bg-black/85 px-4 py-2.5 backdrop-blur-xl">
        <div className="flex items-center gap-2.5">
          <span className="flex items-center gap-1 rounded-full bg-[#D8CBB3] px-2 py-0.5 text-[11px] font-bold text-[#1E1E1C]">
            <Compass size={13} /> WALKTHROUGH
          </span>
          <div>
            <h2 className="text-sm font-bold leading-tight">{property.title}</h2>
            <p className="flex items-center gap-1 text-[11px] text-white/70">
              <MapPin size={11} /> {property.city} • <strong className="text-[#D8CBB3]">{room.name}</strong>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <button onClick={() => setZoom((z) => Math.max(1, +(z - 0.15).toFixed(2)))} className="rounded-lg bg-white/10 p-1.5 hover:bg-white/20"><ZoomOut size={15} /></button>
          <span className="px-1 font-mono text-[11px]">{Math.round(zoom * 100)}%</span>
          <button onClick={() => setZoom((z) => Math.min(1.5, +(z + 0.15).toFixed(2)))} className="rounded-lg bg-white/10 p-1.5 hover:bg-white/20"><ZoomIn size={15} /></button>
          <button
            onClick={() => { setEditMode((v) => !v); setPendingPin(null); }}
            className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold ${editMode ? 'bg-amber-400 text-black' : 'bg-white/10 hover:bg-white/20'}`}
          >
            <Edit3 size={13} /> {editMode ? 'Click Photo to Pin' : 'Edit Pins'}
          </button>
          <button
            onClick={() => setShowSpecs((s) => !s)}
            className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold ${showSpecs ? 'bg-[#D8CBB3] text-[#1E1E1C]' : 'bg-white/10 hover:bg-white/20'}`}
          >
            <Info size={13} /> Dossier & Pool
          </button>
          <button onClick={onClose} className="ml-1 rounded-lg bg-rose-500/85 p-1.5 text-white hover:bg-rose-500"><X size={16} /></button>
        </div>
      </div>

      {/* Main Viewport Stage */}
      <div className="relative flex flex-1 items-center justify-center overflow-hidden">
        {!imgError && (
          <img
            src={room.image}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover opacity-35 blur-3xl"
          />
        )}

        <AnimatePresence mode="wait">
          <motion.div
            key={activeRoomId}
            initial={{ opacity: 0, scale: 1.02 }}
            animate={{ opacity: 1, scale: zoom }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            drag={!editMode && !isPortrait ? 'x' : false}
            dragConstraints={{ left: -180, right: 180 }}
            ref={stageRef}
            onClick={handleStageClick}
            className={`relative flex h-full items-center justify-center ${
              isPortrait ? 'aspect-[9/16] max-h-full border-x border-white/15 shadow-2xl' : 'w-[120%] max-w-none'
            } ${editMode ? 'cursor-crosshair' : !isPortrait ? 'cursor-grab active:cursor-grabbing' : ''}`}
          >
            {!imgError ? (
              <img
                src={room.image}
                alt={room.name}
                onLoad={(e) => setIsPortrait(e.currentTarget.naturalHeight > e.currentTarget.naturalWidth)}
                onError={() => setImgError(true)}
                draggable={false}
                className="pointer-events-none h-full w-full object-cover"
              />
            ) : (
              <div className="arch-fallback flex h-full w-full items-center justify-center text-sm text-white/60">
                Architectural View: {room.name}
              </div>
            )}

            {(room.neighbors || []).map((pin) => (
              <button
                key={pin.id}
                onClick={(e) => {
                  e.stopPropagation();
                  if (!editMode && property.rooms[pin.targetRoomId]) setActiveRoomId(pin.targetRoomId);
                }}
                style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
                className="group absolute z-10 flex -translate-x-1/2 -translate-y-1/2 items-center gap-1.5 rounded-full border border-white/40 bg-black/80 px-3 py-1.5 text-white shadow-xl backdrop-blur-md transition-all hover:bg-[#D8CBB3] hover:text-[#1E1E1C]"
              >
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#D8CBB3] opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#D8CBB3] group-hover:bg-[#1E1E1C]" />
                </span>
                <Navigation size={12} />
                <span className="whitespace-nowrap text-[11px] font-semibold">{pin.label}</span>
              </button>
            ))}

            {(room.materialPins || []).map((mat) => (
              <button
                key={mat.id}
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveMaterial(activeMaterial?.id === mat.id ? null : mat);
                }}
                style={{ left: `${mat.x}%`, top: `${mat.y}%` }}
                className="absolute z-10 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#D8CBB3]/60 bg-[#0F183D]/90 p-1.5 text-[#D8CBB3] shadow-xl transition hover:bg-[#D8CBB3] hover:text-[#1E1E1C]"
              >
                <Sparkles size={13} />
              </button>
            ))}
          </motion.div>
        </AnimatePresence>

        {activeMaterial && (
          <div className="absolute left-4 top-4 z-20 max-w-xs rounded-2xl border border-[#D8CBB3]/40 bg-black/85 p-3.5 shadow-2xl backdrop-blur-xl">
            <div className="mb-1 flex items-start justify-between gap-2">
              <span className="flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-[#D8CBB3]">
                <Sparkles size={12} /> {activeMaterial.title}
              </span>
              <button onClick={() => setActiveMaterial(null)} className="text-white/60 hover:text-white"><X size={13} /></button>
            </div>
            <p className="text-xs leading-relaxed text-white/85">{activeMaterial.note}</p>
          </div>
        )}

        {pendingPin && (
          <form onSubmit={handleSavePin} className="absolute left-1/2 top-14 z-30 w-72 -translate-x-1/2 space-y-2.5 rounded-2xl border border-[#D8CBB3]/40 bg-[#1E1E1C] p-3.5 shadow-2xl">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold">Drop Pin ({pendingPin.x}%, {pendingPin.y}%)</span>
              <button type="button" onClick={() => setPendingPin(null)}><X size={14} /></button>
            </div>
            <div className="flex gap-2">
              <button type="button" onClick={() => setPinType('neighbor')} className={`flex-1 rounded-lg py-1 text-xs font-semibold ${pinType === 'neighbor' ? 'bg-[#D8CBB3] text-[#1E1E1C]' : 'bg-white/10'}`}>Walk Beacon</button>
              <button type="button" onClick={() => setPinType('material')} className={`flex-1 rounded-lg py-1 text-xs font-semibold ${pinType === 'material' ? 'bg-[#D8CBB3] text-[#1E1E1C]' : 'bg-white/10'}`}>Material Note</button>
            </div>
            <input type="text" required placeholder={pinType === 'neighbor' ? 'e.g., Walk to Kitchen' : 'Material Title'} value={pinLabel} onChange={(e) => setPinLabel(e.target.value)} className="w-full rounded-lg border border-white/15 bg-black/40 px-2.5 py-1.5 text-xs" />
            {pinType === 'neighbor' ? (
              <select value={pinTarget} onChange={(e) => setPinTarget(e.target.value)} className="w-full rounded-lg border border-white/15 bg-black/40 px-2.5 py-1.5 text-xs">
                {roomIds.map((id) => <option key={id} value={id}>Go to: {property.rooms[id].name}</option>)}
              </select>
            ) : (
              <textarea placeholder="Architectural detail..." value={pinNote} onChange={(e) => setPinNote(e.target.value)} className="h-14 w-full rounded-lg border border-white/15 bg-black/40 px-2.5 py-1.5 text-xs" />
            )}
            <button type="submit" className="w-full rounded-lg bg-[#D8CBB3] py-1.5 text-xs font-bold text-[#1E1E1C]">Save Pin</button>
          </form>
        )}

        {/* Interactive 3-Tab Dossier */}
        {showSpecs && (
          <div className="absolute right-4 top-4 z-30 w-80 space-y-3 rounded-2xl border border-white/20 bg-[#1E1E1C]/95 p-4 text-xs shadow-2xl backdrop-blur-xl">
            <div className="flex items-center justify-between border-b border-white/15 pb-2">
              <span className="font-bold text-[#D8CBB3]">Sold Architectural Dossier</span>
              <button onClick={() => setShowSpecs(false)}><X size={14} /></button>
            </div>

            <div className="grid grid-cols-3 gap-1 rounded-xl bg-black/40 p-1">
              {[
                { id: 'value', label: 'Value' },
                { id: 'compound', label: 'Pool & Lot' },
                { id: 'neighborhood', label: 'Area' },
              ].map((t) => (
                <button
                  key={t.id}
                  onClick={() => setSpecsTab(t.id)}
                  className={`rounded-lg py-1 text-[11px] font-semibold transition ${
                    specsTab === t.id ? 'bg-[#D8CBB3] text-[#1E1E1C]' : 'text-white/70 hover:text-white'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {specsTab === 'value' && (
              <div className="space-y-2.5">
                <div className="grid grid-cols-2 gap-2">
                  <div className="rounded-xl bg-white/5 p-2"><span className="block opacity-65">Sold Price</span><strong>${property.soldPrice.toLocaleString()}</strong></div>
                  <div className="rounded-xl bg-white/5 p-2"><span className="block opacity-65">Est. 20% Down</span><strong>${(property.downPaymentEst || Math.round(property.soldPrice * 0.2)).toLocaleString()}</strong></div>
                  <div className="rounded-xl bg-white/5 p-2"><span className="block opacity-65">Price / Sq Ft</span><strong>${property.pricePerSqft}/sqft</strong></div>
                  <div className="rounded-xl bg-white/5 p-2"><span className="block opacity-65">Area</span><strong>{property.sqft.toLocaleString()} sqft</strong></div>
                </div>
                <div>
                  <p className="mb-1 font-semibold text-[#D8CBB3]">Why This House Was Worth It</p>
                  <p className="leading-relaxed text-white/80">{property.worthItNote}</p>
                </div>
                <div className="space-y-0.5 border-t border-white/10 pt-2 text-white/70">
                  <p><strong>Style:</strong> {property.style}</p>
                  <p><strong>Material:</strong> {property.primaryMaterial}</p>
                </div>
              </div>
            )}

            {specsTab === 'compound' && (
              <div className="space-y-2.5">
                <div className="rounded-xl bg-white/5 p-2.5">
                  <p className="mb-1 flex items-center gap-1.5 font-semibold text-[#D8CBB3]"><Waves size={13} /> Swimming Pool & Wellness</p>
                  <p className="text-white/85">{property.swimmingPool || 'Heated Architectural Pool & Spa'}</p>
                </div>
                <div className="rounded-xl bg-white/5 p-2.5">
                  <p className="mb-1 flex items-center gap-1.5 font-semibold text-[#D8CBB3]"><ShieldCheck size={13} /> Compound ({property.lotSize || 'Private Estate'})</p>
                  <p className="text-white/85">{property.compoundDetails || 'Gated private architectural compound with landscaped grounds.'}</p>
                </div>
                <div>
                  <p className="mb-1.5 font-semibold text-white/75">Essentials</p>
                  <div className="flex flex-wrap gap-1.5">
                    {(property.essentials || ['Swimming Pool', 'Gated Security', 'Smart Home']).map((item) => (
                      <span key={item} className="rounded-md border border-[#D8CBB3]/35 bg-[#D8CBB3]/10 px-2 py-0.5 text-[10px] font-medium text-[#D8CBB3]">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {specsTab === 'neighborhood' && (
              <div className="space-y-2.5">
                <div className="rounded-xl bg-white/5 p-2.5">
                  <p className="mb-1 flex items-center gap-1.5 font-semibold text-[#D8CBB3]"><Trees size={13} /> {property.neighborhood || property.city}</p>
                  <p className="text-white/85">{property.neighborhoodHighlights || 'Prime residential enclave with direct access to local amenities.'}</p>
                </div>
                <div className="space-y-0.5 border-t border-white/10 pt-2 text-white/70">
                  <p><strong>City:</strong> {property.city}</p>
                  <p><strong>Region:</strong> {property.region}</p>
                  <p><strong>Coordinates:</strong> {property.coordinates}</p>
                </div>
              </div>
            )}
          </div>
        )}

        <div className="absolute bottom-14 right-4 z-20 hidden sm:block">
          <FloorPlanMiniMap rooms={property.rooms} activeRoomId={activeRoomId} onSelectRoom={(id) => setActiveRoomId(id)} />
        </div>
      </div>

      {/* Bottom Room Filmstrip Switcher */}
      <div className="z-20 flex items-center gap-2 overflow-x-auto border-t border-white/15 bg-black/90 px-4 py-2">
        <span className="shrink-0 text-[11px] font-semibold text-white/60">Rooms ({roomEntries.length}):</span>
        {roomEntries.map(([id, r]) => (
          <button
            key={id}
            onClick={() => setActiveRoomId(id)}
            className={`shrink-0 rounded-lg px-3 py-1 text-xs font-semibold transition ${
              id === activeRoomId ? 'bg-[#D8CBB3] text-[#1E1E1C]' : 'bg-white/10 text-white/80 hover:bg-white/20'
            }`}
          >
            {r.name}
          </button>
        ))}
      </div>
    </div>
  );
}
