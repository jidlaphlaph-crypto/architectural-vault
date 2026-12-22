import React from 'react';

export default function FloorPlanMiniMap({ rooms, activeRoomId, onSelectRoom }) {
  const entries = Object.entries(rooms || {});
  return (
    <div
      className="w-56 select-none rounded-2xl border p-3 shadow-2xl backdrop-blur-xl"
      style={{
        background: 'color-mix(in srgb, var(--bg-surface) 88%, transparent)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      <div className="mb-1.5 flex items-center justify-between">
        <span className="text-[10px] font-semibold uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>
          Interactive Floor Plan
        </span>
        <span className="text-[10px] font-semibold" style={{ color: 'var(--accent-primary)' }}>
          {entries.length} Rooms
        </span>
      </div>

      <svg viewBox="0 0 100 100" className="h-32 w-full">
        {entries.map(([roomId, room], idx) => {
          const rect = room.floorPlanRect || {
            x: 10 + (idx % 2) * 42,
            y: 10 + Math.floor(idx / 2) * 42,
            w: 38,
            h: 36,
          };
          const isActive = roomId === activeRoomId;
          return (
            <g
              key={roomId}
              onClick={() => onSelectRoom(roomId)}
              className="cursor-pointer transition-opacity hover:opacity-90"
            >
              <rect
                x={rect.x}
                y={rect.y}
                width={rect.w}
                height={rect.h}
                rx="3"
                fill={isActive ? 'var(--accent-primary)' : 'rgba(255,255,255,0.08)'}
                stroke={isActive ? '#ffffff' : 'rgba(255,255,255,0.28)'}
                strokeWidth={isActive ? '1.5' : '0.8'}
              />
              {isActive && (
                <circle
                  cx={rect.x + rect.w / 2}
                  cy={rect.y + rect.h / 2}
                  r="3.2"
                  fill="var(--accent-contrast)"
                />
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}
