import React, { useId } from 'react';
import {
  ANIME_CHARACTERS,
  CHARACTER_MAP,
  HAIR_COLORS,
  HAIR_COLOR_MAP,
  SILK_COLORS,
  SILK_COLOR_MAP,
} from '../data/gameData';
import { OutfitSelection } from '../types/game';

interface AnimeThaiDollProps {
  outfit: OutfitSelection;
  className?: string;
}

export const AnimeThaiDoll: React.FC<AnimeThaiDollProps> = ({
  outfit,
  className = '',
}) => {
  const uid = useId().replace(/:/g, '');
  const char = CHARACTER_MAP.get(outfit.characterId) ?? ANIME_CHARACTERS[0];
  const hairCol =
    HAIR_COLOR_MAP.get(outfit.hairColorId) ?? HAIR_COLORS[0];
  const upperCol =
    SILK_COLOR_MAP.get(outfit.upperColorId) ?? SILK_COLORS[0];
  const lowerCol =
    SILK_COLOR_MAP.get(outfit.lowerColorId) ?? SILK_COLORS[0];

  const { hairId, upperId, lowerId, headwearId, jewelryId, propId } = outfit;

  // Determine pose hint for right hand when holding prop
  const hasRightHandProp =
    propId === 'prop_fan' ||
    propId === 'prop_garland' ||
    propId === 'prop_lantern' ||
    propId === 'prop_krathong' ||
    propId === 'prop_parasol';

  return (
    <svg
      viewBox="0 0 360 600"
      className={`select-none drop-shadow-[0_14px_24px_rgba(12,8,24,0.45)] ${className}`}
      role="img"
      aria-label={`ตัวละครอนิเมะ ${char.nameTh} ในชุดไทย`}
    >
      <defs>
        {/* Skin Gradients */}
        <linearGradient id={`${uid}-skin`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={char.skinBase} />
          <stop offset="100%" stopColor={char.skinShadow} />
        </linearGradient>

        {/* Hair Gradient */}
        <linearGradient id={`${uid}-hair`} x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0%" stopColor={hairCol.highlight} />
          <stop offset="45%" stopColor={hairCol.base} />
          <stop offset="100%" stopColor={hairCol.shadow} />
        </linearGradient>

        {/* Anime Iris Gradient */}
        <linearGradient id={`${uid}-eye`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={char.eyeDeep} />
          <stop offset="55%" stopColor={char.eyeBase} />
          <stop offset="100%" stopColor={char.eyeAccent} />
        </linearGradient>

        {/* Upper Garment Silk Gradient */}
        <linearGradient id={`${uid}-upper`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={upperCol.light} />
          <stop offset="50%" stopColor={upperCol.primary} />
          <stop offset="100%" stopColor={upperCol.dark} />
        </linearGradient>

        {/* Lower Garment Silk Gradient */}
        <linearGradient id={`${uid}-lower`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={lowerCol.light} />
          <stop offset="45%" stopColor={lowerCol.primary} />
          <stop offset="100%" stopColor={lowerCol.dark} />
        </linearGradient>

        {/* Thai Gold Ornament Gradient */}
        <linearGradient id={`${uid}-gold`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="45%" stopColor="#EAB308" />
          <stop offset="100%" stopColor="#A16207" />
        </linearGradient>

        {/* Silver Ornament Gradient (Lanna) */}
        <linearGradient id={`${uid}-silver`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="50%" stopColor="#CBD5E1" />
          <stop offset="100%" stopColor="#64748B" />
        </linearGradient>

        {/* Thai Yok Dok Gold Brocade Pattern */}
        <pattern
          id={`${uid}-yokdok`}
          width="16"
          height="16"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M8 1 L13 8 L8 15 L3 8 Z"
            fill="none"
            stroke="#FDE68A"
            strokeOpacity="0.32"
            strokeWidth="0.9"
          />
          <circle cx="8" cy="8" r="1.4" fill="#FEF08A" fillOpacity="0.35" />
        </pattern>

        {/* Lanna Horizontal Weave Pattern */}
        <pattern
          id={`${uid}-lanna-weave`}
          width="24"
          height="18"
          patternUnits="userSpaceOnUse"
        >
          <line
            x1="0"
            y1="4"
            x2="24"
            y2="4"
            stroke="#FDE047"
            strokeOpacity="0.35"
            strokeWidth="1.5"
          />
          <line
            x1="0"
            y1="10"
            x2="24"
            y2="10"
            stroke="#1E1B29"
            strokeOpacity="0.25"
            strokeWidth="2"
          />
          <path
            d="M0 15 L6 12 L12 15 L18 12 L24 15"
            fill="none"
            stroke="#FEF9C3"
            strokeOpacity="0.45"
            strokeWidth="1"
          />
        </pattern>

        {/* Glowing Lantern Radial */}
        <radialGradient id={`${uid}-glow`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.95" />
          <stop offset="60%" stopColor="#F59E0B" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Stage Floor Shadow */}
      <ellipse cx="180" cy="574" rx="74" ry="12" fill="rgba(8, 5, 16, 0.45)" />

      {/* === BEHIND-BODY PROP: CHIANG MAI PARASOL === */}
      {propId === 'prop_parasol' && (
        <g id="prop-parasol-back">
          {/* Bamboo handle */}
          <line
            x1="216"
            y1="305"
            x2="255"
            y2="132"
            stroke="#854D0E"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
          {/* Parasol canopy */}
          <path
            d="M148 118 Q255 32 342 155 Q292 142 252 148 Q200 130 148 118 Z"
            fill="#FDF2F8"
            stroke="#DB2777"
            strokeWidth="2"
          />
          <path
            d="M168 118 Q255 48 326 150"
            fill="none"
            stroke="#F472B6"
            strokeWidth="1.6"
            strokeDasharray="4 4"
          />
          {/* Ribs */}
          <line x1="255" y1="88" x2="180" y2="124" stroke="#BE185D" strokeOpacity="0.35" strokeWidth="1" />
          <line x1="255" y1="88" x2="232" y2="140" stroke="#BE185D" strokeOpacity="0.35" strokeWidth="1" />
          <line x1="255" y1="88" x2="290" y2="146" stroke="#BE185D" strokeOpacity="0.35" strokeWidth="1" />
          <line x1="255" y1="88" x2="328" y2="152" stroke="#BE185D" strokeOpacity="0.35" strokeWidth="1" />
          {/* Painted flowers on parasol */}
          <circle cx="235" cy="112" r="5" fill="#F43F5E" opacity="0.7" />
          <circle cx="285" cy="120" r="6" fill="#EC4899" opacity="0.7" />
          <circle cx="255" cy="78" r="4.5" fill={`url(#${uid}-gold)`} />
        </g>
      )}

      {/* === BACK HAIR LAYER === */}
      <g id="back-hair">
        {hairId === 'hair_long_wave' && (
          <path
            d="M126 112 C110 175 102 275 112 362 C118 395 135 412 145 390 C142 330 144 260 150 185 L210 185 C216 260 218 330 215 390 C225 412 242 395 248 362 C258 275 250 175 234 112 Z"
            fill={`url(#${uid}-hair)`}
          />
        )}
        {hairId === 'hair_high_bun' && (
          <g>
            <ellipse cx="180" cy="68" rx="30" ry="26" fill={`url(#${uid}-hair)`} />
            <path
              d="M155 64 Q180 48 205 64"
              fill="none"
              stroke={hairCol.highlight}
              strokeWidth="3"
              strokeLinecap="round"
              opacity="0.55"
            />
          </g>
        )}
        {hairId === 'hair_low_chignon' && (
          <g>
            <ellipse cx="180" cy="166" rx="28" ry="20" fill={`url(#${uid}-hair)`} />
            <circle cx="154" cy="158" r="4" fill={`url(#${uid}-gold)`} />
            <circle cx="206" cy="158" r="4" fill={`url(#${uid}-gold)`} />
          </g>
        )}
        {hairId === 'hair_chic_bob' && (
          <path
            d="M125 112 C114 155 116 200 132 215 C144 222 152 208 152 185 L208 185 C208 208 216 222 228 215 C244 200 246 155 235 112 Z"
            fill={`url(#${uid}-hair)`}
          />
        )}
        {hairId === 'hair_lanna_bun' && (
          <g>
            <ellipse cx="212" cy="108" rx="26" ry="23" fill={`url(#${uid}-hair)`} />
            {/* Lanna dangling hairpin */}
            <line x1="215" y1="88" x2="238" y2="112" stroke={`url(#${uid}-silver)`} strokeWidth="2.5" />
            <circle cx="239" cy="114" r="4" fill="#FDE047" />
            <line x1="234" y1="114" x2="234" y2="138" stroke="#CBD5E1" strokeWidth="1.2" />
            <line x1="242" y1="114" x2="242" y2="136" stroke="#CBD5E1" strokeWidth="1.2" />
          </g>
        )}
        {hairId === 'hair_braid' && (
          <g>
            {/* Long braid draped on viewer's left */}
            <path
              d="M136 140 C124 195 118 255 126 320 C128 338 138 355 134 375 C142 365 148 345 145 322 C138 255 145 198 154 152 Z"
              fill={`url(#${uid}-hair)`}
            />
            {[185, 212, 238, 265, 292, 318].map((y, i) => (
              <ellipse
                key={y}
                cx={134 - (i % 2) * 3}
                cy={y}
                rx="9"
                ry="7"
                fill={hairCol.base}
                stroke={hairCol.shadow}
                strokeWidth="1"
              />
            ))}
            {/* Tiny jasmine blossoms on braid */}
            <circle cx="132" cy="224" r="4" fill="#FFFFFF" />
            <circle cx="130" cy="276" r="4" fill="#FFFFFF" />
            <circle cx="133" cy="328" r="3.5" fill="#FBCFE8" />
          </g>
        )}
      </g>

      {/* === ANIME BASE BODY: NECK, TORSO, ARMS, LEGS === */}
      <g id="anime-body">
        {/* Legs & Calves (visible especially with Chong Kraben or skirt hem) */}
        <path
          d="M158 430 L153 552 L168 554 L175 430 Z"
          fill={`url(#${uid}-skin)`}
        />
        <path
          d="M185 430 L192 554 L207 552 L202 430 Z"
          fill={`url(#${uid}-skin)`}
        />

        {/* White heritage stockings for Chong Kraben / R.5 */}
        {lowerId === 'lower_chong_kraben' && (
          <g>
            <path d="M154 470 L153 552 L168 554 L171 470 Z" fill="#F8FAFC" />
            <path d="M189 470 L192 554 L207 552 L206 470 Z" fill="#F8FAFC" />
          </g>
        )}

        {/* Thai Golden / Silk Slippers */}
        <path
          d="M148 552 Q146 572 162 574 Q173 574 170 552 Z"
          fill={`url(#${uid}-gold)`}
          stroke="#78350F"
          strokeWidth="1"
        />
        <path
          d="M190 552 Q187 574 198 574 Q214 572 212 552 Z"
          fill={`url(#${uid}-gold)`}
          stroke="#78350F"
          strokeWidth="1"
        />

        {/* Left Arm (graceful down curve) */}
        <path
          d="M138 205 C120 245 112 292 122 332 C125 344 134 345 138 334 C132 295 137 252 149 218 Z"
          fill={`url(#${uid}-skin)`}
        />
        {/* Left Hand */}
        <ellipse cx="130" cy="340" rx="6.5" ry="9" fill={char.skinBase} />

        {/* Right Arm (poised or holding prop) */}
        {hasRightHandProp ? (
          <path
            d="M222 205 C238 238 248 272 232 302 C226 312 215 308 219 296 C230 272 222 244 211 218 Z"
            fill={`url(#${uid}-skin)`}
          />
        ) : (
          <path
            d="M222 205 C240 245 248 292 238 332 C235 344 226 345 222 334 C228 295 223 252 211 218 Z"
            fill={`url(#${uid}-skin)`}
          />
        )}
        <ellipse
          cx={hasRightHandProp ? 223 : 230}
          cy={hasRightHandProp ? 302 : 340}
          rx="6.5"
          ry="9"
          fill={char.skinBase}
        />

        {/* Slender Neck & Shoulders */}
        <path
          d="M170 164 L170 194 L136 205 C134 222 142 252 148 286 L212 286 C218 252 226 222 224 205 L190 194 L190 164 Z"
          fill={`url(#${uid}-skin)`}
        />
        {/* Neck shadow & collarbones */}
        <path
          d="M170 168 Q180 179 190 168 L190 178 Q180 185 170 178 Z"
          fill={char.skinShadow}
          opacity="0.7"
        />
        <path
          d="M158 206 Q172 210 177 208 M183 208 Q188 210 202 206"
          fill="none"
          stroke={char.skinShadow}
          strokeWidth="1.3"
          strokeLinecap="round"
        />
      </g>

      {/* === LOWER GARMENT LAYER (PHASIN / CHONG KRABEN) === */}
      <g id="lower-garment">
        {lowerId === 'lower_yokdok_pleat' && (
          <g>
            {/* Main long Phasin silhouette */}
            <path
              d="M148 282 L212 282 C224 345 228 455 222 552 L138 552 C132 455 136 345 148 282 Z"
              fill={`url(#${uid}-lower)`}
            />
            <path
              d="M148 282 L212 282 C224 345 228 455 222 552 L138 552 C132 455 136 345 148 282 Z"
              fill={`url(#${uid}-yokdok)`}
            />
            {/* Center Na-Nang Pleated Fold */}
            <path
              d="M167 284 L193 284 L199 552 L161 552 Z"
              fill={lowerCol.light}
              fillOpacity="0.38"
              stroke={lowerCol.dark}
              strokeWidth="0.9"
            />
            <line x1="174" y1="286" x2="170" y2="552" stroke={lowerCol.dark} strokeWidth="0.8" opacity="0.55" />
            <line x1="180" y1="286" x2="180" y2="552" stroke="#FEF08A" strokeWidth="1.2" opacity="0.7" />
            <line x1="186" y1="286" x2="190" y2="552" stroke={lowerCol.dark} strokeWidth="0.8" opacity="0.55" />
            {/* Gold Hem Border */}
            <rect x="139" y="532" width="82" height="20" fill={`url(#${uid}-gold)`} opacity="0.92" />
            <path
              d="M142 542 L152 536 L162 542 L172 536 L182 542 L192 536 L202 542 L212 536 L220 542"
              fill="none"
              stroke="#78350F"
              strokeWidth="1.1"
            />
          </g>
        )}

        {lowerId === 'lower_chong_kraben' && (
          <g>
            {/* Voluminous Chong Kraben draped pant silhouette */}
            <path
              d="M147 282 L213 282 C236 328 238 408 218 462 L188 456 L180 398 L172 456 L142 462 C122 408 124 328 147 282 Z"
              fill={`url(#${uid}-lower)`}
            />
            <path
              d="M147 282 L213 282 C236 328 238 408 218 462 L188 456 L180 398 L172 456 L142 462 C122 408 124 328 147 282 Z"
              fill={`url(#${uid}-yokdok)`}
              opacity="0.5"
            />
            {/* Draped folds */}
            <path
              d="M168 286 Q178 350 180 415 Q182 350 192 286"
              fill={lowerCol.dark}
              opacity="0.32"
            />
            <path
              d="M140 355 Q158 375 166 440 M220 355 Q202 375 194 440"
              fill="none"
              stroke={lowerCol.light}
              strokeWidth="1.4"
              opacity="0.45"
            />
            {/* Cuffs at calves */}
            <path d="M142 454 L173 448 L172 459 L142 465 Z" fill={lowerCol.trim} opacity="0.85" />
            <path d="M218 454 L187 448 L188 459 L218 465 Z" fill={lowerCol.trim} opacity="0.85" />
          </g>
        )}

        {lowerId === 'lower_lanna_tinjok' && (
          <g>
            <path
              d="M148 282 L212 282 C222 350 224 460 218 552 L142 552 C136 460 138 350 148 282 Z"
              fill={`url(#${uid}-lower)`}
            />
            <path
              d="M148 282 L212 282 C222 350 224 460 218 552 L142 552 C136 460 138 350 148 282 Z"
              fill={`url(#${uid}-lanna-weave)`}
            />
            {/* Deep Lanna Tin Jok Border */}
            <path
              d="M140 486 L220 486 L218 552 L142 552 Z"
              fill="#7F1D1D"
            />
            <path
              d="M140 486 L220 486 L219 500 L141 500 Z"
              fill={`url(#${uid}-gold)`}
            />
            {/* Diamond Tin Jok motifs */}
            {[152, 170, 188, 206].map((x) => (
              <path
                key={x}
                d={`M${x} 508 L${x + 7} 522 L${x} 536 L${x - 7} 522 Z`}
                fill="#FDE047"
                stroke="#F59E0B"
                strokeWidth="1"
              />
            ))}
            <rect x="142" y="544" width="76" height="8" fill={`url(#${uid}-gold)`} />
          </g>
        )}

        {lowerId === 'lower_wrap_sinh' && (
          <g>
            <path
              d="M148 282 L212 282 C220 355 222 465 216 552 L144 552 C138 465 140 355 148 282 Z"
              fill={`url(#${uid}-lower)`}
            />
            {/* Diagonal wrap overlap */}
            <path
              d="M174 282 L198 552 L216 552 C222 465 220 355 212 282 Z"
              fill={lowerCol.dark}
              opacity="0.25"
            />
            <line x1="174" y1="282" x2="196" y2="552" stroke={lowerCol.trim} strokeWidth="1.6" opacity="0.85" />
            <rect x="144" y="535" width="72" height="17" fill={`url(#${uid}-gold)`} opacity="0.88" />
          </g>
        )}

        {lowerId === 'lower_festive_pleat' && (
          <g>
            <path
              d="M148 282 L212 282 C226 355 232 465 226 550 L134 550 C128 465 134 355 148 282 Z"
              fill={`url(#${uid}-lower)`}
            />
            {/* Soft Lotus Sheen Folds */}
            <path d="M168 284 L162 550" stroke={lowerCol.light} strokeWidth="2.5" opacity="0.45" />
            <path d="M180 284 L180 550" stroke={lowerCol.dark} strokeWidth="1.5" opacity="0.35" />
            <path d="M192 284 L198 550" stroke={lowerCol.light} strokeWidth="2.5" opacity="0.45" />
            {/* Lotus petal gold trim */}
            <path
              d="M134 532 Q146 522 158 532 Q170 522 180 532 Q190 522 202 532 Q214 522 226 532 L226 550 L134 550 Z"
              fill={`url(#${uid}-gold)`}
              opacity="0.9"
            />
          </g>
        )}

        {lowerId === 'lower_rama5_skirt' && (
          <g>
            {/* Flared R.5 Lace Skirt */}
            <path
              d="M148 282 L212 282 C230 355 244 455 246 544 Q180 558 114 544 C116 455 130 355 148 282 Z"
              fill={`url(#${uid}-lower)`}
            />
            {/* Lace Tiered Ruffles */}
            <path
              d="M120 492 Q180 506 240 492 L244 520 Q180 534 116 520 Z"
              fill={lowerCol.accent}
              opacity="0.72"
            />
            <path
              d="M116 520 Q180 534 244 520 L246 544 Q180 558 114 544 Z"
              fill="#FFFFFF"
              opacity="0.82"
              stroke={lowerCol.primary}
              strokeWidth="0.8"
            />
          </g>
        )}
      </g>

      {/* === UPPER GARMENT LAYER (SABAI / THAI BLOUSE) === */}
      <g id="upper-garment">
        {upperId === 'upper_chakkri_gold' && (
          <g>
            {/* Inner Gold Wrap Bodice */}
            <path
              d="M144 214 Q180 222 214 220 L212 285 L148 285 Z"
              fill={upperCol.dark}
            />
            {/* Flowing Trailing Sabai Tail behind left hip */}
            <path
              d="M144 202 L126 290 C118 355 112 435 122 498 L152 486 C144 420 148 340 156 285 Z"
              fill={`url(#${uid}-upper)`}
              stroke="#FDE047"
              strokeWidth="1.5"
            />
            {/* Diagonal Sabai Sash across chest */}
            <path
              d="M140 202 L166 200 L215 282 L147 285 Z"
              fill={`url(#${uid}-upper)`}
            />
            <path
              d="M140 202 L166 200 L215 282 L147 285 Z"
              fill={`url(#${uid}-yokdok)`}
            />
            {/* Gold embroidered diagonal border */}
            <line
              x1="164"
              y1="201"
              x2="213"
              y2="282"
              stroke={`url(#${uid}-gold)`}
              strokeWidth="4"
            />
            <line
              x1="141"
              y1="203"
              x2="148"
              y2="284"
              stroke={`url(#${uid}-gold)`}
              strokeWidth="3"
            />
          </g>
        )}

        {upperId === 'upper_pleated_sabai' && (
          <g>
            {/* Long flowing pleated silk tail */}
            <path
              d="M142 204 L128 290 C116 365 110 435 118 505 L148 492 C142 425 146 348 156 286 Z"
              fill={`url(#${uid}-upper)`}
              opacity="0.92"
            />
            {/* Diagonal Sabai */}
            <path
              d="M139 202 L166 200 L214 282 L147 285 Z"
              fill={`url(#${uid}-upper)`}
            />
            {/* Fine accordion pleat lines */}
            {[0, 1, 2, 3, 4].map((idx) => (
              <line
                key={idx}
                x1={143 + idx * 5}
                y1={202}
                x2={156 + idx * 12}
                y2={284}
                stroke={upperCol.light}
                strokeWidth="1"
                opacity="0.65"
              />
            ))}
          </g>
        )}

        {upperId === 'upper_boromphiman' && (
          <g>
            {/* Long fitted sleeves */}
            <path
              d="M140 204 L120 250 L114 316 L128 318 L137 265 L149 225 Z"
              fill={`url(#${uid}-upper)`}
            />
            <path
              d="M220 204 L240 250 L246 316 L232 318 L223 265 L211 225 Z"
              fill={`url(#${uid}-upper)`}
            />
            {/* Fitted torso */}
            <path
              d="M140 204 Q180 212 220 204 L212 285 L148 285 Z"
              fill={`url(#${uid}-upper)`}
            />
            <path
              d="M140 204 Q180 212 220 204 L212 285 L148 285 Z"
              fill={`url(#${uid}-yokdok)`}
              opacity="0.7"
            />
            {/* Ornate Gold Neck & Cuffs */}
            <path
              d="M164 198 Q180 215 196 198"
              fill="none"
              stroke={`url(#${uid}-gold)`}
              strokeWidth="6"
            />
            <rect x="114" y="308" width="15" height="8" fill={`url(#${uid}-gold)`} />
            <rect x="231" y="308" width="15" height="8" fill={`url(#${uid}-gold)`} />
          </g>
        )}

        {upperId === 'upper_chitralada' && (
          <g>
            {/* Sleeves */}
            <path
              d="M139 204 L120 255 L115 312 L129 314 L137 265 L149 224 Z"
              fill={`url(#${uid}-upper)`}
            />
            <path
              d="M221 204 L240 255 L245 312 L231 314 L223 265 L211 224 Z"
              fill={`url(#${uid}-upper)`}
            />
            {/* Jacket Torso */}
            <path
              d="M139 204 L167 195 L193 195 L221 204 L214 294 Q180 302 146 294 Z"
              fill={`url(#${uid}-upper)`}
            />
            {/* Standing Mandarin Collar */}
            <path
              d="M167 187 L193 187 L195 199 L165 199 Z"
              fill={upperCol.dark}
              stroke={upperCol.trim}
              strokeWidth="1"
            />
            {/* Center Gold Buttons */}
            <line x1="180" y1="199" x2="180" y2="292" stroke={upperCol.dark} strokeWidth="1" opacity="0.45" />
            {[212, 229, 246, 263, 280].map((y) => (
              <circle key={y} cx="180" cy={y} r="2.3" fill={`url(#${uid}-gold)`} />
            ))}
          </g>
        )}

        {upperId === 'upper_rama5_lace' && (
          <g>
            {/* Iconic Puff "Leg-of-Mutton" Sleeves (แขนหมูแฮม) */}
            <path
              d="M144 202 C112 195 104 234 124 256 L116 306 L129 308 L139 258 L150 222 Z"
              fill={`url(#${uid}-upper)`}
              stroke="#FFFFFF"
              strokeWidth="1.2"
            />
            <path
              d="M216 202 C248 195 256 234 236 256 L244 306 L231 308 L221 258 L210 222 Z"
              fill={`url(#${uid}-upper)`}
              stroke="#FFFFFF"
              strokeWidth="1.2"
            />
            {/* Lace Fitted Bodice */}
            <path
              d="M142 203 L166 192 L194 192 L218 203 L212 287 L148 287 Z"
              fill={`url(#${uid}-upper)`}
            />
            {/* Ruffled High Lace Collar & Sash Ribbon */}
            <path
              d="M165 186 Q180 192 195 186 L195 198 Q180 205 165 198 Z"
              fill="#FFFFFF"
              stroke={upperCol.primary}
              strokeWidth="1"
            />
            {/* Lace V-yoke ruffle */}
            <path
              d="M150 205 Q180 236 210 205"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="3"
              strokeDasharray="3 2"
            />
            {/* Lace Cuffs */}
            <rect x="115" y="298" width="15" height="9" rx="2" fill="#FFFFFF" />
            <rect x="230" y="298" width="15" height="9" rx="2" fill="#FFFFFF" />
          </g>
        )}

        {upperId === 'upper_rueanton' && (
          <g>
            {/* 3/4 Sleeves */}
            <path
              d="M139 204 L120 255 L118 284 L132 286 L140 250 L149 224 Z"
              fill={`url(#${uid}-upper)`}
            />
            <path
              d="M221 204 L240 255 L242 284 L228 286 L220 250 L211 224 Z"
              fill={`url(#${uid}-upper)`}
            />
            {/* Collarless Blouse */}
            <path
              d="M139 204 L165 196 Q180 208 195 196 L221 204 L214 295 Q180 302 146 295 Z"
              fill={`url(#${uid}-upper)`}
            />
            {[218, 236, 254, 272].map((y) => (
              <circle key={y} cx="180" cy={y} r="2" fill="#FFFBEB" stroke={upperCol.dark} strokeWidth="0.6" />
            ))}
          </g>
        )}

        {upperId === 'upper_lanna_pat' && (
          <g>
            {/* Sleeves */}
            <path
              d="M139 204 L118 258 L116 308 L130 310 L138 262 L149 224 Z"
              fill={`url(#${uid}-upper)`}
            />
            <path
              d="M221 204 L242 258 L244 308 L230 310 L222 262 L211 224 Z"
              fill={`url(#${uid}-upper)`}
            />
            {/* Wrap-front Tai Lue Bodice */}
            <path
              d="M139 204 L166 196 L194 196 L221 204 L214 292 L146 292 Z"
              fill={`url(#${uid}-upper)`}
            />
            {/* Diagonal Wrap Trim */}
            <path
              d="M167 196 L204 288 L194 290 L158 199 Z"
              fill={`url(#${uid}-gold)`}
              opacity="0.9"
            />
            {/* Sleeve Cuff Trim */}
            <rect x="116" y="298" width="15" height="9" fill={`url(#${uid}-gold)`} />
            <rect x="229" y="298" width="15" height="9" fill={`url(#${uid}-gold)`} />
            {/* Side Tie Tassel */}
            <circle cx="204" cy="272" r="3" fill="#FDE047" />
            <line x1="204" y1="275" x2="208" y2="294" stroke="#FDE047" strokeWidth="1.5" />
          </g>
        )}

        {/* Default Waistband */}
        <path
          d="M147 281 L213 281 L212 290 L148 290 Z"
          fill={`url(#${uid}-gold)`}
          opacity="0.92"
        />
      </g>

      {/* === JEWELRY & ORNAMENTS LAYER === */}
      <g id="jewelry-layer">
        {jewelryId === 'jewel_krongkho' && (
          <g>
            {/* Jeweled Krong Kho Crescent Collar */}
            <path
              d="M154 199 Q180 226 206 199 Q180 214 154 199 Z"
              fill={`url(#${uid}-gold)`}
              stroke="#92400E"
              strokeWidth="0.9"
            />
            {/* Thap Suang Pectoral Pendant */}
            <path
              d="M180 214 L189 225 L180 237 L171 225 Z"
              fill={`url(#${uid}-gold)`}
              stroke="#92400E"
              strokeWidth="0.9"
            />
            <circle cx="180" cy="225" r="3" fill="#E11D48" />
            {/* Golden Armlets (พาหุรัด) */}
            <rect x="129" y="226" width="14" height="5" rx="2" fill={`url(#${uid}-gold)`} transform="rotate(14 136 228)" />
            <rect x="217" y="226" width="14" height="5" rx="2" fill={`url(#${uid}-gold)`} transform="rotate(-14 224 228)" />
            {/* Gold Bangles */}
            <rect x="120" y="320" width="13" height="5" rx="2" fill={`url(#${uid}-gold)`} />
            <rect x={hasRightHandProp ? 216 : 227} y={hasRightHandProp ? 290 : 320} width="13" height="5" rx="2" fill={`url(#${uid}-gold)`} />
          </g>
        )}

        {jewelryId === 'jewel_sangwan' && (
          <g>
            {/* Diagonal Gold Sangwan Chains */}
            <path
              d="M156 198 Q178 248 214 282"
              fill="none"
              stroke={`url(#${uid}-gold)`}
              strokeWidth="3.5"
              strokeDasharray="4 2"
            />
            <path
              d="M204 198 Q182 248 146 282"
              fill="none"
              stroke={`url(#${uid}-gold)`}
              strokeWidth="3.5"
              strokeDasharray="4 2"
            />
            <circle cx="180" cy="242" r="5" fill={`url(#${uid}-gold)`} stroke="#92400E" strokeWidth="0.8" />
            <circle cx="180" cy="242" r="2" fill="#F43F5E" />
          </g>
        )}

        {jewelryId === 'jewel_pearls' && (
          <g>
            {/* Multi-strand Pearls */}
            {[0, 7].map((offset) => (
              <path
                key={offset}
                d={`M160 ${197 + offset} Q180 ${216 + offset} 200 ${197 + offset}`}
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="3"
                strokeDasharray="0.5 4"
                strokeLinecap="round"
              />
            ))}
            <circle cx="180" cy="215" r="4" fill={`url(#${uid}-gold)`} />
            <circle cx="180" cy="215" r="2" fill="#FFFFFF" />
          </g>
        )}

        {jewelryId === 'jewel_lanna_silver' && (
          <g>
            {/* Lanna Silver Torque */}
            <path
              d="M157 198 Q180 222 203 198"
              fill="none"
              stroke={`url(#${uid}-silver)`}
              strokeWidth="5"
              strokeLinecap="round"
            />
            {/* Hanging silver triangles */}
            {[166, 173, 180, 187, 194].map((x) => (
              <path
                key={x}
                d={`M${x} 210 L${x + 2.5} 218 L${x - 2.5} 218 Z`}
                fill={`url(#${uid}-silver)`}
              />
            ))}
            {/* Silver bangles */}
            <rect x="118" y="320" width="13" height="5" rx="2" fill={`url(#${uid}-silver)`} />
          </g>
        )}

        {jewelryId === 'jewel_belt_earring' && (
          <g>
            {/* Ornate Pan Neng Belt Buckle */}
            <rect x="147" y="280" width="66" height="10" fill={`url(#${uid}-gold)`} />
            <path
              d="M180 274 L192 285 L180 296 L168 285 Z"
              fill={`url(#${uid}-gold)`}
              stroke="#78350F"
              strokeWidth="1"
            />
            <circle cx="180" cy="285" r="3" fill="#10B981" />
          </g>
        )}

        {jewelryId === 'jewel_minimal_gold' && (
          <g>
            <rect x="120" y="323" width="12" height="3" rx="1.5" fill={`url(#${uid}-gold)`} />
          </g>
        )}
      </g>

      {/* === ANIME HEAD, EXPRESSIVE EYES & FRONT HAIR === */}
      <g id="anime-head">
        {/* Ears */}
        <ellipse cx="141" cy="136" rx="5.5" ry="9" fill={char.skinBase} />
        <ellipse cx="219" cy="136" rx="5.5" ry="9" fill={char.skinBase} />

        {/* Earrings on ears */}
        {(jewelryId === 'jewel_krongkho' ||
          jewelryId === 'jewel_belt_earring' ||
          jewelryId === 'jewel_sangwan') && (
          <g>
            <path d="M140 143 L143 156 L137 156 Z" fill={`url(#${uid}-gold)`} />
            <path d="M220 143 L223 156 L217 156 Z" fill={`url(#${uid}-gold)`} />
          </g>
        )}
        {jewelryId === 'jewel_pearls' && (
          <g>
            <circle cx="140" cy="146" r="3" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="0.6" />
            <circle cx="220" cy="146" r="3" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="0.6" />
          </g>
        )}
        {(jewelryId === 'jewel_minimal_gold' || jewelryId === 'jewel_lanna_silver') && (
          <g>
            <circle
              cx="140"
              cy="145"
              r="2.6"
              fill={jewelryId === 'jewel_lanna_silver' ? '#E2E8F0' : '#FACC15'}
            />
            <circle
              cx="220"
              cy="145"
              r="2.6"
              fill={jewelryId === 'jewel_lanna_silver' ? '#E2E8F0' : '#FACC15'}
            />
          </g>
        )}

        {/* Anime Face Contour */}
        <path
          d="M142 115 C142 90 160 80 180 80 C200 80 218 90 218 115 C218 144 202 169 180 172 C158 169 142 144 142 115 Z"
          fill={`url(#${uid}-skin)`}
        />

        {/* Soft Anime Cheek Blush */}
        <ellipse cx="155" cy="145" rx="9" ry="4.5" fill={char.blushColor} opacity="0.48" />
        <ellipse cx="205" cy="145" rx="9" ry="4.5" fill={char.blushColor} opacity="0.48" />
        {/* Delicate anime blush lines */}
        <line x1="152" y1="146" x2="155" y2="143" stroke="#FB7185" strokeWidth="0.9" opacity="0.5" />
        <line x1="156" y1="146" x2="159" y2="143" stroke="#FB7185" strokeWidth="0.9" opacity="0.5" />
        <line x1="201" y1="146" x2="204" y2="143" stroke="#FB7185" strokeWidth="0.9" opacity="0.5" />
        <line x1="205" y1="146" x2="208" y2="143" stroke="#FB7185" strokeWidth="0.9" opacity="0.5" />

        {/* === JAPANESE ANIME EYES === */}
        {[159, 201].map((cx, idx) => {
          const isLeft = idx === 0;
          const dir = isLeft ? 1 : -1;
          const lashTilt =
            char.eyeStyle === 'regal'
              ? -2
              : char.eyeStyle === 'cheerful'
                ? 1
                : 0;
          return (
            <g key={cx}>
              {/* Sclera */}
              <ellipse cx={cx} cy="131" rx="10.5" ry="11.5" fill="#FFFFFF" />
              {/* Iris */}
              <ellipse
                cx={cx + dir * 0.5}
                cy="132"
                rx="7.6"
                ry="9.4"
                fill={`url(#${uid}-eye)`}
              />
              {/* Pupil */}
              <ellipse cx={cx + dir * 0.5} cy="132" rx="3.4" ry="4.2" fill="#18122B" />
              {/* Top Iris Shadow */}
              <path
                d={`M${cx - 8} 127 Q${cx} 122 ${cx + 8} 127`}
                fill="none"
                stroke={char.eyeDeep}
                strokeWidth="2.5"
                opacity="0.55"
              />
              {/* Main Anime Catchlight Sparkle */}
              <circle cx={cx - 3} cy="127" r="2.8" fill="#FFFFFF" />
              <circle cx={cx + 3} cy="136" r="1.4" fill="#FFFFFF" opacity="0.9" />
              {/* Upper Eyelash */}
              <path
                d={`M${cx - 11.5} ${128 + (isLeft ? lashTilt : -lashTilt)} Q${cx} 117 ${cx + 11.5} ${128 + (isLeft ? -lashTilt : lashTilt)}`}
                fill="none"
                stroke="#1F162B"
                strokeWidth="2.6"
                strokeLinecap="round"
              />
              {/* Lower delicate lash */}
              <path
                d={`M${cx - 6} 142 Q${cx} 143.5 ${cx + 6} 142`}
                fill="none"
                stroke="#475569"
                strokeWidth="0.9"
                opacity="0.6"
              />
              {/* Eyebrow */}
              <path
                d={`M${cx - 8} ${116 + (isLeft ? lashTilt * 0.6 : -lashTilt * 0.6)} Q${cx} 113 ${cx + 8} ${116 + (isLeft ? -lashTilt * 0.6 : lashTilt * 0.6)}`}
                fill="none"
                stroke={hairCol.shadow}
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </g>
          );
        })}

        {/* Delicate Anime Nose & Smile */}
        <path
          d="M179 144 L180.5 147"
          stroke={char.skinShadow}
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <path
          d="M173 156 Q180 161 187 156"
          fill="none"
          stroke={char.lipColor}
          strokeWidth="1.8"
          strokeLinecap="round"
        />

        {/* === FRONT ANIME HAIR & BANGS === */}
        <g id="front-hair">
          {/* Crown Base */}
          <path
            d="M138 122 C136 86 158 72 180 72 C202 72 224 86 222 122 C216 102 200 94 180 94 C160 94 144 102 138 122 Z"
            fill={`url(#${uid}-hair)`}
          />
          {/* Face-framing anime side locks */}
          <path
            d="M140 105 C135 128 136 156 144 178 C147 162 146 135 148 114 Z"
            fill={`url(#${uid}-hair)`}
          />
          <path
            d="M220 105 C225 128 224 156 216 178 C213 162 214 135 212 114 Z"
            fill={`url(#${uid}-hair)`}
          />
          {/* Airy Japanese Anime Bangs */}
          <path
            d="M145 98 Q154 114 162 120 Q162 104 170 96 Q175 113 180 121 Q185 113 190 96 Q198 104 198 120 Q206 114 215 98 Q196 86 180 86 Q164 86 145 98 Z"
            fill={`url(#${uid}-hair)`}
          />
          {/* Anime Hair Gloss Halo */}
          <path
            d="M151 94 Q165 86 178 90 M186 90 Q198 86 209 94"
            fill="none"
            stroke={hairCol.highlight}
            strokeWidth="2.4"
            strokeLinecap="round"
            opacity="0.65"
          />
          {/* Hairpin / Flower details for specific hairstyles */}
          {hairId === 'hair_long_wave' && (
            <g transform="translate(216, 114)">
              <circle cx="0" cy="0" r="6" fill="#FBCFE8" />
              <circle cx="0" cy="0" r="2.2" fill="#FACC15" />
            </g>
          )}
          {hairId === 'hair_chic_bob' && (
            <rect
              x="207"
              y="107"
              width="12"
              height="3.5"
              rx="1.5"
              fill={`url(#${uid}-gold)`}
              transform="rotate(-18 212 108)"
            />
          )}
        </g>
      </g>

      {/* === HEADWEAR LAYER === */}
      <g id="headwear-layer">
        {headwearId === 'head_chada' && (
          <g>
            {/* Ear Wings (กรรเจียกจร) */}
            <path d="M139 124 Q127 104 133 88 Q141 102 144 120 Z" fill={`url(#${uid}-gold)`} stroke="#92400E" strokeWidth="0.8" />
            <path d="M221 124 Q233 104 227 88 Q219 102 216 120 Z" fill={`url(#${uid}-gold)`} stroke="#92400E" strokeWidth="0.8" />
            {/* Chada Crown Band */}
            <path
              d="M142 94 Q180 78 218 94 L212 81 Q180 65 148 81 Z"
              fill={`url(#${uid}-gold)`}
              stroke="#78350F"
              strokeWidth="1"
            />
            {/* Tiered Spire */}
            <path
              d="M154 78 L180 12 L206 78 Q180 68 154 78 Z"
              fill={`url(#${uid}-gold)`}
              stroke="#78350F"
              strokeWidth="1"
            />
            {/* Horizontal Crown Rings */}
            <line x1="162" y1="58" x2="198" y2="58" stroke="#92400E" strokeWidth="1.5" />
            <line x1="169" y1="40" x2="191" y2="40" stroke="#92400E" strokeWidth="1.5" />
            {/* Ruby Gem Center */}
            <circle cx="180" cy="79" r="4" fill="#E11D48" stroke="#FEF08A" strokeWidth="1" />
          </g>
        )}

        {headwearId === 'head_ratklao' && (
          <g>
            <path
              d="M148 86 Q180 70 212 86 L204 72 Q180 58 156 72 Z"
              fill={`url(#${uid}-gold)`}
              stroke="#78350F"
              strokeWidth="1"
            />
            {/* Flame peak */}
            <path
              d="M167 70 L180 34 L193 70 Z"
              fill={`url(#${uid}-gold)`}
              stroke="#78350F"
              strokeWidth="0.9"
            />
            <circle cx="180" cy="68" r="3.5" fill="#F43F5E" />
            <circle cx="164" cy="76" r="2" fill="#FFFFFF" />
            <circle cx="196" cy="76" r="2" fill="#FFFFFF" />
          </g>
        )}

        {headwearId === 'head_lanna_crown' && (
          <g>
            <path
              d="M144 92 Q180 66 216 92"
              fill="none"
              stroke={`url(#${uid}-gold)`}
              strokeWidth="5"
              strokeLinecap="round"
            />
            {/* Orchid Blossoms */}
            <circle cx="152" cy="87" r="6" fill="#FDE047" stroke="#CA8A04" strokeWidth="0.8" />
            <circle cx="208" cy="87" r="6" fill="#FDE047" stroke="#CA8A04" strokeWidth="0.8" />
            <circle cx="180" cy="76" r="7" fill="#F472B6" stroke="#BE185D" strokeWidth="0.8" />
            <circle cx="180" cy="76" r="2.5" fill="#FEF08A" />
          </g>
        )}

        {headwearId === 'head_garland' && (
          <g>
            {/* Jasmine Wreath around Crown */}
            <path
              d="M148 86 Q180 68 212 86"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray="1 7"
            />
            {/* Hanging pink rosebud tassels */}
            <line x1="214" y1="88" x2="218" y2="112" stroke="#FFFFFF" strokeWidth="2.5" />
            <circle cx="218" cy="114" r="3.5" fill="#F472B6" />
          </g>
        )}

        {headwearId === 'head_rama5_pearl' && (
          <g>
            <path
              d="M143 92 Q180 72 217 92"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="5.5"
              strokeLinecap="round"
            />
            <path
              d="M143 92 Q180 72 217 92"
              fill="none"
              stroke="#CBD5E1"
              strokeWidth="2.5"
              strokeDasharray="0.5 6"
              strokeLinecap="round"
            />
            {/* Side Lace Bow */}
            <path d="M210 82 L224 72 L222 88 Z" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="0.8" />
            <circle cx="210" cy="83" r="3.5" fill={`url(#${uid}-gold)`} />
          </g>
        )}
      </g>

      {/* === FOREGROUND HELD PROPS === */}
      <g id="prop-layer">
        {propId === 'prop_garland' && (
          <g transform="translate(218, 298)">
            <ellipse cx="0" cy="18" rx="11" ry="15" fill="none" stroke="#FFFFFF" strokeWidth="5.5" />
            <ellipse cx="0" cy="18" rx="11" ry="15" fill="none" stroke="#86EFAC" strokeWidth="1.5" strokeDasharray="3 3" />
            <circle cx="0" cy="34" r="4" fill="#F43F5E" />
            <line x1="-4" y1="36" x2="-5" y2="48" stroke="#FFFFFF" strokeWidth="2" />
            <line x1="4" y1="36" x2="5" y2="48" stroke="#FFFFFF" strokeWidth="2" />
          </g>
        )}

        {propId === 'prop_krathong' && (
          <g transform="translate(210, 294)">
            {/* Ambient Candle Glow */}
            <circle cx="14" cy="-2" r="24" fill={`url(#${uid}-glow)`} />
            {/* Lotus Petals */}
            <path d="M-8 14 L36 14 L29 28 L-1 28 Z" fill="#15803D" stroke="#14532D" strokeWidth="1" />
            <path d="M-4 14 Q2 2 8 14 Q14 0 20 14 Q26 2 32 14 Z" fill="#F472B6" stroke="#DB2777" strokeWidth="0.8" />
            {/* Candle & Flame */}
            <rect x="12" y="2" width="4" height="12" fill="#FDE047" />
            <path d="M14 -6 Q18 0 14 3 Q10 0 14 -6 Z" fill="#FEF08A" stroke="#F59E0B" strokeWidth="0.8" />
          </g>
        )}

        {propId === 'prop_lantern' && (
          <g transform="translate(226, 296)">
            <line x1="-4" y1="6" x2="26" y2="-16" stroke="#78350F" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="26" y1="-16" x2="26" y2="6" stroke="#FDE047" strokeWidth="1.2" />
            <circle cx="26" cy="24" r="30" fill={`url(#${uid}-glow)`} />
            {/* Hexagonal Yi Peng Lantern */}
            <path
              d="M14 14 L26 6 L38 14 L38 36 L26 44 L14 36 Z"
              fill="#F59E0B"
              stroke="#FEF08A"
              strokeWidth="1.5"
            />
            <path
              d="M18 16 L26 10 L34 16 L34 34 L26 40 L18 34 Z"
              fill="#FEF08A"
              opacity="0.7"
            />
            <line x1="26" y1="44" x2="26" y2="58" stroke="#DC2626" strokeWidth="2" />
          </g>
        )}

        {propId === 'prop_fan' && (
          <g transform="translate(216, 298) rotate(-18)">
            <path
              d="M0 12 L-24 -14 Q0 -28 24 -14 Z"
              fill={upperCol.light}
              stroke={`url(#${uid}-gold)`}
              strokeWidth="2"
            />
            <line x1="0" y1="12" x2="-12" y2="-18" stroke="#B45309" strokeWidth="0.8" opacity="0.5" />
            <line x1="0" y1="12" x2="0" y2="-21" stroke="#B45309" strokeWidth="0.8" opacity="0.5" />
            <line x1="0" y1="12" x2="12" y2="-18" stroke="#B45309" strokeWidth="0.8" opacity="0.5" />
            <circle cx="0" cy="12" r="2.5" fill={`url(#${uid}-gold)`} />
          </g>
        )}
      </g>
    </svg>
  );
};
