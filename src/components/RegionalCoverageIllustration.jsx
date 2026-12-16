import React from 'react';
import { COVERAGE_REGIONS } from '../data/coverageLocations';

export function RegionalCoverageIllustration({ activeRegionId, onSelectRegion }) {
  return (
    <div className="rounded-[10px] border border-[#B89558] bg-[#FFF9ED] p-5 sm:p-6">
      <svg
        viewBox="0 0 420 460"
        className="w-full max-w-[360px] mx-auto h-auto"
        role="img"
        aria-label="Schematic Tamil Nadu regional coverage illustration highlighting Northern, Western, Central, and Southern Tamil Nadu."
      >
        {/* Subtle decorative frame */}
        <rect x="12" y="12" width="396" height="436" rx="10" fill="#F5EBD8" fillOpacity="0.45" stroke="#DED5C2" />

        {/* Schematic Tamil Nadu silhouette */}
        <path
          d="M210 38 L292 52 L320 96 L305 162 L292 225 L312 268 L280 315 L235 362 L188 422 L154 408 L156 352 L134 294 L94 236 L82 174 L118 118 L152 68 Z"
          fill="#E7EFDD"
          stroke="#244B37"
          strokeWidth="2"
        />

        {/* Northern Tamil Nadu */}
        <g onClick={() => onSelectRegion && onSelectRegion('region-north')} className="cursor-pointer">
          <circle
            cx="248"
            cy="96"
            r={activeRegionId === 'region-north' ? 28 : 22}
            fill={activeRegionId === 'region-north' ? '#244B37' : '#FFF9ED'}
            stroke="#B89558"
            strokeWidth="2"
          />
          <text
            x="248"
            y="99"
            textAnchor="middle"
            fontSize="10"
            fontWeight="700"
            fill={activeRegionId === 'region-north' ? '#FFF9ED' : '#163628'}
          >
            North
          </text>
          <text x="295" y="92" fontSize="10" fill="#29322B" fontWeight="600">Chennai</text>
          <text x="165" y="102" fontSize="9.5" fill="#6B6B5E">Hosur • Vellore</text>
        </g>

        {/* Western Tamil Nadu */}
        <g onClick={() => onSelectRegion && onSelectRegion('region-west')} className="cursor-pointer">
          <circle
            cx="148"
            cy="198"
            r={activeRegionId === 'region-west' ? 30 : 24}
            fill={activeRegionId === 'region-west' ? '#244B37' : '#FFF9ED'}
            stroke="#B89558"
            strokeWidth="2"
          />
          <text
            x="148"
            y="201"
            textAnchor="middle"
            fontSize="10"
            fontWeight="700"
            fill={activeRegionId === 'region-west' ? '#FFF9ED' : '#163628'}
          >
            West
          </text>
          <text x="148" y="238" textAnchor="middle" fontSize="10" fill="#29322B" fontWeight="600">
            Coimbatore • Erode • Salem
          </text>
        </g>

        {/* Central Tamil Nadu */}
        <g onClick={() => onSelectRegion && onSelectRegion('region-central')} className="cursor-pointer">
          <circle
            cx="256"
            cy="228"
            r={activeRegionId === 'region-central' ? 28 : 22}
            fill={activeRegionId === 'region-central' ? '#244B37' : '#FFF9ED'}
            stroke="#B89558"
            strokeWidth="2"
          />
          <text
            x="256"
            y="231"
            textAnchor="middle"
            fontSize="10"
            fontWeight="700"
            fill={activeRegionId === 'region-central' ? '#FFF9ED' : '#163628'}
          >
            Central
          </text>
          <text x="256" y="264" textAnchor="middle" fontSize="9.5" fill="#29322B" fontWeight="600">
            Trichy • Thanjavur
          </text>
        </g>

        {/* Southern Tamil Nadu */}
        <g onClick={() => onSelectRegion && onSelectRegion('region-south')} className="cursor-pointer">
          <circle
            cx="200"
            cy="332"
            r={activeRegionId === 'region-south' ? 28 : 22}
            fill={activeRegionId === 'region-south' ? '#244B37' : '#FFF9ED'}
            stroke="#B89558"
            strokeWidth="2"
          />
          <text
            x="200"
            y="335"
            textAnchor="middle"
            fontSize="10"
            fontWeight="700"
            fill={activeRegionId === 'region-south' ? '#FFF9ED' : '#163628'}
          >
            South
          </text>
          <text x="200" y="374" textAnchor="middle" fontSize="10" fill="#29322B" fontWeight="600">
            Madurai • Tirunelveli
          </text>
        </g>
      </svg>

      {/* Accessible Region Selector Buttons */}
      <div className="mt-4 flex flex-wrap justify-center gap-2">
        {COVERAGE_REGIONS.map((region) => (
          <button
            key={region.id}
            type="button"
            onClick={() => onSelectRegion && onSelectRegion(region.id)}
            aria-pressed={activeRegionId === region.id}
            className={`px-3 py-1.5 rounded-[4px] text-xs font-semibold border transition-colors cursor-pointer ${
              activeRegionId === region.id
                ? 'bg-[#244B37] text-[#FFF9ED] border-[#244B37]'
                : 'bg-white text-[#163628] border-[#DED5C2] hover:border-[#B89558]'
            }`}
          >
            {region.name}
          </button>
        ))}
      </div>
    </div>
  );
}
