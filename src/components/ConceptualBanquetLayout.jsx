import React, { useState } from 'react';
import { BANQUET_LAYOUT_ZONES } from '../data/banquetLayout';

export function ConceptualBanquetLayout() {
  const [activeZoneId, setActiveZoneId] = useState(BANQUET_LAYOUT_ZONES[0].id);
  const activeZone =
    BANQUET_LAYOUT_ZONES.find((z) => z.id === activeZoneId) || BANQUET_LAYOUT_ZONES[0];

  return (
    <div className="rounded-[10px] border border-[#B89558] bg-white p-5 sm:p-7 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5 pb-4 border-b border-[#DED5C2]">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#80602B]">
            Conceptual Visual Diagram (Fictional Example)
          </p>
          <h3 className="font-display text-xl sm:text-2xl text-[#163628]">
            Illustrative Banquet Flow Composition
          </h3>
        </div>
        <span className="px-3 py-1 rounded-[4px] bg-[#F5EBD8] border border-[#DED5C2] text-xs font-medium text-[#6B6B5E]">
          Not an approved venue or safety plan
        </span>
      </div>

      {/* Simplified Scalable SVG Illustration */}
      <div className="rounded-[8px] border border-[#DED5C2] bg-[#FFF9ED] p-3 sm:p-5 overflow-hidden">
        <svg
          viewBox="0 0 800 420"
          className="w-full h-auto"
          role="img"
          aria-label="Simplified conceptual banquet hospitality layout showing guest entrance, welcome beverages, starter counter, main buffet, dining area, dessert counter, beverage station, and service access area."
        >
          <rect x="16" y="16" width="768" height="388" rx="10" fill="#FFF9ED" stroke="#B89558" strokeWidth="2" />
          <rect x="28" y="28" width="744" height="364" rx="6" fill="none" stroke="#DED5C2" strokeDasharray="5 5" />

          {/* Guest Entrance */}
          <g onClick={() => setActiveZoneId('zone-entry')} className="cursor-pointer">
            <rect
              x="44"
              y="165"
              width="95"
              height="90"
              rx="6"
              fill={activeZoneId === 'zone-entry' ? '#244B37' : '#E7EFDD'}
              stroke="#244B37"
              strokeWidth="1.5"
            />
            <text
              x="91"
              y="206"
              textAnchor="middle"
              fontSize="11"
              fontWeight="600"
              fill={activeZoneId === 'zone-entry' ? '#FFF9ED' : '#163628'}
            >
              Guest
            </text>
            <text
              x="91"
              y="223"
              textAnchor="middle"
              fontSize="11"
              fontWeight="600"
              fill={activeZoneId === 'zone-entry' ? '#FFF9ED' : '#163628'}
            >
              Entrance
            </text>
          </g>

          {/* Welcome Beverage Area */}
          <g onClick={() => setActiveZoneId('zone-welcome-bev')} className="cursor-pointer">
            <rect
              x="162"
              y="52"
              width="150"
              height="70"
              rx="6"
              fill={activeZoneId === 'zone-welcome-bev' ? '#244B37' : '#F5EBD8'}
              stroke="#B89558"
              strokeWidth="1.5"
            />
            <text
              x="237"
              y="84"
              textAnchor="middle"
              fontSize="11"
              fontWeight="600"
              fill={activeZoneId === 'zone-welcome-bev' ? '#FFF9ED' : '#163628'}
            >
              Welcome Beverage
            </text>
            <text
              x="237"
              y="101"
              textAnchor="middle"
              fontSize="10"
              fill={activeZoneId === 'zone-welcome-bev' ? '#E8BC73' : '#6B6B5E'}
            >
              Area
            </text>
          </g>

          {/* Starter Counter */}
          <g onClick={() => setActiveZoneId('zone-starters')} className="cursor-pointer">
            <rect
              x="338"
              y="52"
              width="150"
              height="70"
              rx="6"
              fill={activeZoneId === 'zone-starters' ? '#244B37' : '#F5EBD8'}
              stroke="#B89558"
              strokeWidth="1.5"
            />
            <text
              x="413"
              y="91"
              textAnchor="middle"
              fontSize="11"
              fontWeight="600"
              fill={activeZoneId === 'zone-starters' ? '#FFF9ED' : '#163628'}
            >
              Starter Counter
            </text>
          </g>

          {/* Main Buffet */}
          <g onClick={() => setActiveZoneId('zone-main-buffet')} className="cursor-pointer">
            <rect
              x="514"
              y="52"
              width="175"
              height="100"
              rx="6"
              fill={activeZoneId === 'zone-main-buffet' ? '#63272D' : '#F3E3DF'}
              stroke="#8A3E42"
              strokeWidth="1.5"
            />
            <text
              x="601"
              y="98"
              textAnchor="middle"
              fontSize="12"
              fontWeight="600"
              fill={activeZoneId === 'zone-main-buffet' ? '#FFF9ED' : '#63272D'}
            >
              Main Buffet
            </text>
            <text
              x="601"
              y="116"
              textAnchor="middle"
              fontSize="10"
              fill={activeZoneId === 'zone-main-buffet' ? '#F5EBD8' : '#8A3E42'}
            >
              Veg &amp; Non-Veg Wings
            </text>
          </g>

          {/* Dining Area */}
          <g onClick={() => setActiveZoneId('zone-dining')} className="cursor-pointer">
            <rect
              x="185"
              y="165"
              width="320"
              height="190"
              rx="8"
              fill={activeZoneId === 'zone-dining' ? '#244B37' : '#E7EFDD'}
              stroke="#244B37"
              strokeWidth="1.5"
            />
            <text
              x="345"
              y="255"
              textAnchor="middle"
              fontSize="13"
              fontWeight="600"
              fill={activeZoneId === 'zone-dining' ? '#FFF9ED' : '#163628'}
            >
              Seated Dining Area
            </text>
            <text
              x="345"
              y="274"
              textAnchor="middle"
              fontSize="10"
              fill={activeZoneId === 'zone-dining' ? '#E8BC73' : '#6B6B5E'}
            >
              Tables / Banana-Leaf Rows
            </text>
          </g>

          {/* Dessert Counter */}
          <g onClick={() => setActiveZoneId('zone-dessert')} className="cursor-pointer">
            <rect
              x="530"
              y="185"
              width="145"
              height="74"
              rx="6"
              fill={activeZoneId === 'zone-dessert' ? '#244B37' : '#F5EBD8'}
              stroke="#B89558"
              strokeWidth="1.5"
            />
            <text
              x="602"
              y="226"
              textAnchor="middle"
              fontSize="11"
              fontWeight="600"
              fill={activeZoneId === 'zone-dessert' ? '#FFF9ED' : '#163628'}
            >
              Dessert Counter
            </text>
          </g>

          {/* Beverage Station */}
          <g onClick={() => setActiveZoneId('zone-beverage')} className="cursor-pointer">
            <rect
              x="530"
              y="281"
              width="145"
              height="74"
              rx="6"
              fill={activeZoneId === 'zone-beverage' ? '#244B37' : '#F5EBD8'}
              stroke="#B89558"
              strokeWidth="1.5"
            />
            <text
              x="602"
              y="322"
              textAnchor="middle"
              fontSize="11"
              fontWeight="600"
              fill={activeZoneId === 'zone-beverage' ? '#FFF9ED' : '#163628'}
            >
              Beverage Station
            </text>
          </g>

          {/* Service Access Area */}
          <g onClick={() => setActiveZoneId('zone-service')} className="cursor-pointer">
            <rect
              x="706"
              y="52"
              width="52"
              height="303"
              rx="6"
              fill={activeZoneId === 'zone-service' ? '#29322B' : '#EFECE4'}
              stroke="#6B6B5E"
              strokeWidth="1.5"
              strokeDasharray="4 3"
            />
            <text
              x="732"
              y="204"
              textAnchor="middle"
              fontSize="11"
              fontWeight="600"
              transform="rotate(-90 732 204)"
              fill={activeZoneId === 'zone-service' ? '#FFF9ED' : '#29322B'}
            >
              Service Access Area
            </text>
          </g>
        </svg>
      </div>

      {/* Accessible Text Controls Outside Illustration */}
      <div className="mt-5 flex flex-wrap gap-2">
        {BANQUET_LAYOUT_ZONES.map((zone) => {
          const selected = zone.id === activeZoneId;
          return (
            <button
              key={zone.id}
              type="button"
              onClick={() => setActiveZoneId(zone.id)}
              aria-pressed={selected}
              className={`px-3.5 py-2 rounded-[5px] text-xs sm:text-sm font-medium border transition-colors cursor-pointer ${
                selected
                  ? 'bg-[#244B37] text-[#FFF9ED] border-[#244B37]'
                  : 'bg-[#FFF9ED] text-[#29322B] border-[#DED5C2] hover:border-[#B89558]'
              }`}
            >
              {zone.label}
            </button>
          );
        })}
      </div>

      <div className="mt-4 rounded-[6px] bg-[#E7EFDD] border border-[#244B37]/25 px-4 py-3 text-sm text-[#163628]">
        <strong className="font-semibold">{activeZone.label}:</strong> {activeZone.note}
      </div>

      <p className="mt-3 text-xs text-[#6B6B5E]">
        Fictional conceptual illustration only — not an approved event layout, fire-safety plan, evacuation diagram, building plan, or verified accessibility layout. Actual venue arrangements must be assessed by event and venue professionals.
      </p>
    </div>
  );
}
