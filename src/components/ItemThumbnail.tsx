import React from 'react';
import { SILK_COLORS, SILK_COLOR_MAP } from '../data/gameData';
import { ColorToneId, ThaiCostumeItem } from '../types/game';

interface ItemThumbnailProps {
  item: ThaiCostumeItem;
  activeColorId?: ColorToneId;
}

export const ItemThumbnail: React.FC<ItemThumbnailProps> = ({
  item,
  activeColorId,
}) => {
  const palette =
    SILK_COLOR_MAP.get(item.colorable && activeColorId ? activeColorId : item.defaultColor) ??
    SILK_COLORS[0];

  const renderGlyph = () => {
    switch (item.category) {
      case 'hair':
        return (
          <g>
            <path
              d="M14 26 C14 14 22 10 30 10 C38 10 46 14 46 26 C46 34 42 40 38 44 L22 44 C18 40 14 34 14 26 Z"
              fill="#312E43"
            />
            {item.id === 'hair_high_bun' && (
              <circle cx="30" cy="11" r="7" fill="#312E43" stroke="#EAB308" strokeWidth="1.2" />
            )}
            {item.id === 'hair_lanna_bun' && (
              <>
                <circle cx="40" cy="18" r="6" fill="#312E43" />
                <circle cx="43" cy="15" r="2.5" fill="#FACC15" />
              </>
            )}
            {item.id === 'hair_long_wave' && (
              <circle cx="41" cy="24" r="3.5" fill="#F9A8D4" />
            )}
            {item.id === 'hair_braid' && (
              <path d="M20 26 L16 48" stroke="#312E43" strokeWidth="5" strokeLinecap="round" />
            )}
            <path
              d="M20 20 Q30 15 40 20"
              fill="none"
              stroke="#94A3B8"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </g>
        );

      case 'upper':
        return (
          <g>
            {item.id.includes('sabai') || item.id.includes('chakkri') ? (
              <>
                <path
                  d="M16 14 L28 14 L42 44 L20 44 Z"
                  fill={palette.primary}
                  stroke={palette.trim}
                  strokeWidth="1.5"
                />
                <path
                  d="M18 16 L13 46 L22 46 L22 24 Z"
                  fill={palette.dark}
                />
              </>
            ) : (
              <>
                <path
                  d="M16 18 L24 14 L36 14 L44 18 L48 34 L41 35 L39 25 L39 45 L21 45 L21 25 L19 35 L12 34 Z"
                  fill={palette.primary}
                  stroke={palette.trim}
                  strokeWidth="1.3"
                />
                {item.id === 'upper_rama5_lace' && (
                  <>
                    <circle cx="17" cy="22" r="5" fill={palette.light} />
                    <circle cx="43" cy="22" r="5" fill={palette.light} />
                  </>
                )}
              </>
            )}
          </g>
        );

      case 'lower':
        return (
          <g>
            {item.id === 'lower_chong_kraben' ? (
              <path
                d="M18 12 L42 12 L47 36 L34 40 L30 28 L26 40 L13 36 Z"
                fill={palette.primary}
                stroke={palette.trim}
                strokeWidth="1.4"
              />
            ) : (
              <>
                <path
                  d="M18 12 L42 12 L45 48 L15 48 Z"
                  fill={palette.primary}
                />
                <rect x="15" y="41" width="30" height="7" fill={palette.trim} />
                {item.id === 'lower_yokdok_pleat' && (
                  <rect x="26" y="12" width="8" height="36" fill={palette.light} opacity="0.45" />
                )}
                {item.id === 'lower_lanna_tinjok' && (
                  <rect x="16" y="24" width="28" height="3" fill="#FDE047" opacity="0.7" />
                )}
              </>
            )}
          </g>
        );

      case 'headwear':
        if (item.id === 'head_none') {
          return (
            <circle
              cx="30"
              cy="30"
              r="11"
              fill="none"
              stroke="#94A3B8"
              strokeWidth="1.8"
              strokeDasharray="3 3"
            />
          );
        }
        if (item.id === 'head_chada') {
          return (
            <g>
              <path d="M20 44 L30 10 L40 44 Z" fill="#EAB308" stroke="#854D0E" strokeWidth="1.2" />
              <circle cx="30" cy="40" r="2.5" fill="#E11D48" />
            </g>
          );
        }
        if (item.id === 'head_ratklao') {
          return (
            <g>
              <path d="M18 38 Q30 28 42 38 L37 28 L30 15 L23 28 Z" fill="#EAB308" stroke="#854D0E" strokeWidth="1.2" />
            </g>
          );
        }
        return (
          <g>
            <path d="M15 36 Q30 20 45 36" fill="none" stroke={palette.primary} strokeWidth="4" strokeLinecap="round" />
            <circle cx="30" cy="26" r="4.5" fill="#F472B6" />
            <circle cx="20" cy="31" r="3.5" fill="#FEF08A" />
            <circle cx="40" cy="31" r="3.5" fill="#FEF08A" />
          </g>
        );

      case 'jewelry':
        return (
          <g>
            <path
              d="M15 18 Q30 38 45 18"
              fill="none"
              stroke={item.id === 'jewel_lanna_silver' ? '#94A3B8' : item.id === 'jewel_pearls' ? '#E2E8F0' : '#EAB308'}
              strokeWidth="4"
              strokeLinecap="round"
            />
            <path
              d="M30 29 L35 36 L30 43 L25 36 Z"
              fill={item.id === 'jewel_lanna_silver' ? '#CBD5E1' : '#EAB308'}
            />
            <circle cx="30" cy="36" r="2" fill="#E11D48" />
          </g>
        );

      case 'prop':
        if (item.id === 'prop_none') {
          return (
            <circle
              cx="30"
              cy="30"
              r="11"
              fill="none"
              stroke="#94A3B8"
              strokeWidth="1.8"
              strokeDasharray="3 3"
            />
          );
        }
        if (item.id === 'prop_krathong') {
          return (
            <g>
              <path d="M16 34 L44 34 L40 44 L20 44 Z" fill="#15803D" />
              <path d="M18 34 Q24 22 30 34 Q36 22 42 34 Z" fill="#F472B6" />
              <circle cx="30" cy="20" r="3" fill="#FDE047" />
            </g>
          );
        }
        if (item.id === 'prop_lantern') {
          return (
            <g>
              <path d="M22 20 L30 14 L38 20 L38 36 L30 42 L22 36 Z" fill="#F59E0B" stroke="#FEF08A" strokeWidth="1.4" />
              <line x1="30" y1="42" x2="30" y2="50" stroke="#DC2626" strokeWidth="2" />
            </g>
          );
        }
        if (item.id === 'prop_parasol') {
          return (
            <g>
              <path d="M12 30 Q30 10 48 30 Z" fill="#FBCFE8" stroke="#DB2777" strokeWidth="1.4" />
              <line x1="30" y1="18" x2="30" y2="48" stroke="#854D0E" strokeWidth="2" />
            </g>
          );
        }
        if (item.id === 'prop_fan') {
          return (
            <path d="M30 42 L14 22 Q30 12 46 22 Z" fill="#FDE68A" stroke="#B45309" strokeWidth="1.5" />
          );
        }
        return (
          <g>
            <circle cx="30" cy="26" r="10" fill="none" stroke="#E2E8F0" strokeWidth="4" />
            <circle cx="30" cy="40" r="3.5" fill="#F43F5E" />
          </g>
        );
    }
  };

  return (
    <svg viewBox="0 0 60 56" className="w-12 h-11 shrink-0" aria-hidden="true">
      {renderGlyph()}
    </svg>
  );
};
