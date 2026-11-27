import React from 'react';
import { CAST } from '../data/cast';
import type { CharacterId, Emotion } from '../types/game';

const EMOTION_ICON: Record<Emotion, { text: string; bg: string; color: string }> = {
  normal: { text: '', bg: '', color: '' },
  happy: { text: '★', bg: '#DCFCE7', color: '#14532D' },
  shocked: { text: '?!', bg: '#FFE4E6', color: '#9F1239' },
  angry: { text: '!!', bg: '#E11D48', color: '#FFFFFF' },
  smug: { text: '⚡', bg: '#FEF3C7', color: '#92400E' },
  sweat: { text: '💧', bg: '#CFFAFE', color: '#0E7490' },
  victory: { text: '✦', bg: '#FBBF24', color: '#102931' },
};

interface CharacterPortraitProps {
  character: CharacterId;
  bossArtId?: string;
  emotion?: Emotion;
  size?: number;
  talking?: boolean;
  shaking?: boolean;
}

export const BossComicSvg: React.FC<{ artId: string }> = ({ artId }) => {
  switch (artId) {
    case 'dr_karbon':
      return <img src="./art/dr_karbon.jpg" alt="Dr. Karbon-Sıfır" />;
    case 'omega_mikrobot':
      return <img src="./art/omega_mikrobot.jpg" alt="OMEGA MİKRO-BOT" />;
    case 'baron_denaturator':
      return (
        <svg viewBox="0 0 160 160" width="100%" height="100%">
          <rect width="160" height="160" fill="#FEF3C7" />
          {/* Steam spiky hair */}
          <path d="M38 56 Q32 22 60 32 Q80 10 100 32 Q128 22 122 56 Z" fill="#F97316" stroke="#102931" strokeWidth="4" />
          {/* Head */}
          <circle cx="80" cy="76" r="34" fill="#FDE68A" stroke="#102931" strokeWidth="4" />
          {/* Thermometer monocle */}
          <circle cx="95" cy="72" r="12" fill="#FFE4E6" stroke="#E11D48" strokeWidth="3.5" />
          <circle cx="65" cy="72" r="5" fill="#102931" />
          <circle cx="95" cy="72" r="5" fill="#E11D48" />
          {/* Evil grin */}
          <path d="M62 92 Q80 106 98 90" fill="#FFFFFF" stroke="#102931" strokeWidth="3.5" strokeLinecap="round" />
          {/* Hair dryer blasting heat */}
          <rect x="12" y="102" width="44" height="22" rx="8" fill="#E11D48" stroke="#102931" strokeWidth="3.5" />
          <rect x="20" y="122" width="14" height="22" rx="4" fill="#102931" />
          <path d="M58 106 L74 100 M58 113 L78 113 M58 120 L74 126" stroke="#EA580C" strokeWidth="3.5" strokeLinecap="round" />
          {/* Acid spray bottle */}
          <rect x="112" y="102" width="30" height="40" rx="8" fill="#22C55E" stroke="#102931" strokeWidth="3.5" />
          <path d="M118 102 L118 90 L134 90" fill="none" stroke="#102931" strokeWidth="4" strokeLinecap="round" />
          <text x="127" y="127" textAnchor="middle" fontSize="12" fontWeight="900" fill="#102931">pH</text>
        </svg>
      );
    case 'grevci_tas':
      return (
        <svg viewBox="0 0 160 160" width="100%" height="100%">
          <rect width="160" height="160" fill="#E2E8F0" />
          <polygon points="34,132 24,78 52,32 108,28 138,76 126,132" fill="#94A3B8" stroke="#102931" strokeWidth="4.5" strokeLinejoin="round" />
          <polygon points="52,32 82,66 24,78" fill="#CBD5E1" stroke="#102931" strokeWidth="2.5" />
          {/* Angry googly eyes */}
          <circle cx="62" cy="76" r="11" fill="#FFF" stroke="#102931" strokeWidth="3.5" />
          <circle cx="98" cy="76" r="11" fill="#FFF" stroke="#102931" strokeWidth="3.5" />
          <circle cx="65" cy="78" r="4.5" fill="#102931" />
          <circle cx="95" cy="74" r="4.5" fill="#102931" />
          <path d="M48 60 L74 68 M112 60 L86 68" stroke="#102931" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M62 106 Q80 96 98 106" fill="none" stroke="#102931" strokeWidth="4" strokeLinecap="round" />
          <rect x="44" y="120" width="72" height="22" rx="6" fill="#F59E0B" stroke="#102931" strokeWidth="3" />
          <text x="80" y="135" textAnchor="middle" fontSize="11" fontWeight="900" fill="#102931">CANLIYIM!</text>
        </svg>
      );
    case 'hidroliz_korsani':
      return (
        <svg viewBox="0 0 160 160" width="100%" height="100%">
          <rect width="160" height="160" fill="#CFFAFE" />
          {/* Water droplet pirate body */}
          <path d="M80 18 C118 68, 128 100, 118 128 C108 148, 52 148, 42 128 C32 100, 42 68, 80 18 Z" fill="#06B6D4" stroke="#102931" strokeWidth="4.5" />
          {/* Pirate bandana */}
          <path d="M50 68 Q80 56 110 68 L114 82 Q80 72 46 82 Z" fill="#E11D48" stroke="#102931" strokeWidth="3.5" />
          {/* Eye patch + eye */}
          <circle cx="66" cy="96" r="9" fill="#102931" />
          <circle cx="96" cy="96" r="9" fill="#FFF" stroke="#102931" strokeWidth="3" />
          <circle cx="96" cy="96" r="4" fill="#102931" />
          <path d="M64 118 Q80 128 96 116" fill="none" stroke="#102931" strokeWidth="3.5" strokeLinecap="round" />
          <text x="80" y="54" textAnchor="middle" fontSize="13" fontWeight="900" fill="#FFF">H2O</text>
        </svg>
      );
    case 'isyanci_lizozom':
      return (
        <svg viewBox="0 0 160 160" width="100%" height="100%">
          <rect width="160" height="160" fill="#FFEDD5" />
          <circle cx="80" cy="82" r="50" fill="#EA580C" stroke="#102931" strokeWidth="4.5" />
          <circle cx="52" cy="58" r="10" fill="#FDBA74" opacity="0.6" />
          <circle cx="62" cy="76" r="9" fill="#FFF" stroke="#102931" strokeWidth="3" />
          <circle cx="98" cy="76" r="9" fill="#FFF" stroke="#102931" strokeWidth="3" />
          <circle cx="64" cy="76" r="4" fill="#102931" />
          <circle cx="96" cy="76" r="4" fill="#102931" />
          <path d="M50 62 L74 68 M110 62 L86 68" stroke="#102931" strokeWidth="4" strokeLinecap="round" />
          <rect x="46" y="106" width="68" height="24" rx="7" fill="#E11D48" stroke="#102931" strokeWidth="3" />
          <text x="80" y="122" textAnchor="middle" fontSize="11" fontWeight="900" fill="#FFF">OTOLİZ!</text>
        </svg>
      );
    case 'gumrukcu_fosfolipit':
      return (
        <svg viewBox="0 0 160 160" width="100%" height="100%">
          <rect width="160" height="160" fill="#CFFAFE" />
          {/* Two wiggly hydrophobic tails */}
          <path d="M64 96 Q54 118 68 140 M96 96 Q106 118 92 140" fill="none" stroke="#F59E0B" strokeWidth="10" strokeLinecap="round" />
          {/* Hydrophilic head */}
          <circle cx="80" cy="68" r="36" fill="#0891B2" stroke="#102931" strokeWidth="4.5" />
          {/* Customs officer cap */}
          <path d="M44 46 L116 46 L108 26 L52 26 Z" fill="#102931" />
          <rect x="38" y="44" width="84" height="8" rx="3" fill="#FBBF24" stroke="#102931" strokeWidth="2.5" />
          <circle cx="66" cy="68" r="5" fill="#FFF" />
          <circle cx="94" cy="68" r="5" fill="#FFF" />
          {/* Big mustache */}
          <path d="M54 84 Q68 74 80 84 Q92 74 106 84" fill="none" stroke="#102931" strokeWidth="6" strokeLinecap="round" />
        </svg>
      );
    case 'sahte_yarasa':
      return (
        <svg viewBox="0 0 160 160" width="100%" height="100%">
          <rect width="160" height="160" fill="#FEF3C7" />
          <path d="M16 74 Q42 36 62 74 Q42 108 16 74 Z" fill="#F59E0B" stroke="#102931" strokeWidth="3.5" />
          <path d="M144 74 Q118 36 98 74 Q118 108 144 74 Z" fill="#F59E0B" stroke="#102931" strokeWidth="3.5" />
          <circle cx="80" cy="84" r="30" fill="#334155" stroke="#102931" strokeWidth="4" />
          <polygon points="56,60 66,36 74,56" fill="#334155" stroke="#102931" strokeWidth="3" />
          <polygon points="104,60 94,36 86,56" fill="#334155" stroke="#102931" strokeWidth="3" />
          <circle cx="70" cy="80" r="6" fill="#FBBF24" />
          <circle cx="90" cy="80" r="6" fill="#FBBF24" />
          <path d="M68 98 L74 92 L80 98 L86 92 L92 98" fill="none" stroke="#FFF" strokeWidth="3" />
        </svg>
      );
    case 'kral_virus':
      return (
        <svg viewBox="0 0 160 160" width="100%" height="100%">
          <rect width="160" height="160" fill="#FFE4E6" />
          {/* Crown */}
          <polygon points="58,34 64,16 80,26 96,16 102,34" fill="#FBBF24" stroke="#102931" strokeWidth="3" />
          {/* Bacteriophage icosahedral head */}
          <polygon points="80,32 114,52 114,84 80,100 46,84 46,52" fill="#E11D48" stroke="#102931" strokeWidth="4" />
          <circle cx="67" cy="66" r="7" fill="#FFF" stroke="#102931" strokeWidth="2.5" />
          <circle cx="93" cy="66" r="7" fill="#FFF" stroke="#102931" strokeWidth="2.5" />
          <circle cx="68" cy="66" r="3" fill="#102931" />
          <circle cx="92" cy="66" r="3" fill="#102931" />
          <path d="M68 84 Q80 78 92 84" fill="none" stroke="#FFF" strokeWidth="3.5" strokeLinecap="round" />
          {/* Tail + legs */}
          <rect x="74" y="100" width="12" height="24" fill="#102931" />
          <path d="M74 122 L42 144 M74 122 L58 148 M86 122 L118 144 M86 122 L102 148" stroke="#102931" strokeWidth="4.5" strokeLinecap="round" />
        </svg>
      );
    case 'klon_kedi':
      return (
        <svg viewBox="0 0 160 160" width="100%" height="100%">
          <rect width="160" height="160" fill="#FEF3C7" />
          {[50, 110].map((cx) => (
            <g key={cx}>
              <polygon points={`${cx - 24},54 ${cx - 18},28 ${cx - 4},46`} fill="#F59E0B" stroke="#102931" strokeWidth="3.5" />
              <polygon points={`${cx + 24},54 ${cx + 18},28 ${cx + 4},46`} fill="#F59E0B" stroke="#102931" strokeWidth="3.5" />
              <circle cx={cx} cy="78" r="28" fill="#FBBF24" stroke="#102931" strokeWidth="4" />
              <circle cx={cx - 9} cy="74" r="4.5" fill="#102931" />
              <circle cx={cx + 9} cy="74" r="4.5" fill="#102931" />
              <path d={`M${cx - 8} 90 Q${cx} 96 ${cx + 8} 90`} fill="none" stroke="#102931" strokeWidth="3" strokeLinecap="round" />
            </g>
          ))}
          <text x="80" y="136" textAnchor="middle" fontSize="13" fontWeight="900" fill="#102931">2n → 2n ×16!</text>
        </svg>
      );
    case 'mitotor':
      return (
        <svg viewBox="0 0 160 160" width="100%" height="100%">
          <rect width="160" height="160" fill="#FFE4E6" />
          <path d="M26 80 C26 42, 68 38, 80 62 C92 38, 134 42, 134 80 C134 118, 92 122, 80 98 C68 122, 26 118, 26 80 Z" fill="#FB7185" stroke="#102931" strokeWidth="4.5" />
          <circle cx="54" cy="76" r="10" fill="#FFF" stroke="#102931" strokeWidth="3" />
          <circle cx="106" cy="76" r="10" fill="#FFF" stroke="#102931" strokeWidth="3" />
          <circle cx="56" cy="76" r="4.5" fill="#102931" />
          <circle cx="104" cy="76" r="4.5" fill="#102931" />
          <path d="M44 96 L64 92 M96 92 L116 96" stroke="#102931" strokeWidth="4" strokeLinecap="round" />
          <text x="80" y="142" textAnchor="middle" fontSize="12" fontWeight="900" fill="#881337">KONTROLSÜZ!</text>
        </svg>
      );
    case 'rh_hayalet':
      return (
        <svg viewBox="0 0 160 160" width="100%" height="100%">
          <rect width="160" height="160" fill="#FFE4E6" />
          <circle cx="80" cy="80" r="50" fill="#E11D48" stroke="#102931" strokeWidth="4.5" />
          <circle cx="80" cy="80" r="28" fill="#BE123C" />
          <circle cx="64" cy="72" r="8" fill="#FFF" stroke="#102931" strokeWidth="2.5" />
          <circle cx="96" cy="72" r="8" fill="#FFF" stroke="#102931" strokeWidth="2.5" />
          <circle cx="64" cy="72" r="3.5" fill="#102931" />
          <circle cx="96" cy="72" r="3.5" fill="#102931" />
          <text x="80" y="106" textAnchor="middle" fontSize="15" fontWeight="900" fill="#FBBF24">Anti-D!</text>
        </svg>
      );
    case 'duk_soyagaci':
      return (
        <svg viewBox="0 0 160 160" width="100%" height="100%">
          <rect width="160" height="160" fill="#FDF8EC" />
          <rect x="44" y="20" width="72" height="24" rx="6" fill="#102931" />
          <rect x="34" y="42" width="92" height="8" rx="4" fill="#F59E0B" stroke="#102931" strokeWidth="2.5" />
          <rect x="44" y="54" width="72" height="72" rx="14" fill="#FDE68A" stroke="#102931" strokeWidth="4" />
          <circle cx="94" cy="80" r="12" fill="#CFFAFE" stroke="#102931" strokeWidth="3" />
          <circle cx="66" cy="80" r="5" fill="#102931" />
          <circle cx="94" cy="80" r="4.5" fill="#102931" />
          <path d="M58 104 Q80 96 102 104" fill="none" stroke="#102931" strokeWidth="4.5" strokeLinecap="round" />
        </svg>
      );
    case 'plastik_imparator':
      return (
        <svg viewBox="0 0 160 160" width="100%" height="100%">
          <rect width="160" height="160" fill="#DCFCE7" />
          {/* Algae slime crown + plastic monster */}
          <path d="M24 132 C22 72, 46 34, 80 34 C114 34, 138 72, 136 132 Z" fill="#15803D" stroke="#102931" strokeWidth="4.5" />
          <polygon points="54,38 62,14 80,28 98,14 106,38" fill="#06B6D4" stroke="#102931" strokeWidth="3" />
          <circle cx="62" cy="76" r="10" fill="#FBBF24" stroke="#102931" strokeWidth="3" />
          <circle cx="98" cy="76" r="10" fill="#FBBF24" stroke="#102931" strokeWidth="3" />
          <circle cx="64" cy="76" r="4.5" fill="#E11D48" />
          <circle cx="96" cy="76" r="4.5" fill="#E11D48" />
          <path d="M54 106 L68 98 L80 108 L92 98 L106 106" fill="none" stroke="#FBBF24" strokeWidth="4" strokeLinecap="round" />
          <text x="80" y="128" textAnchor="middle" fontSize="11" fontWeight="900" fill="#FFF">DDT ×1000</text>
        </svg>
      );
    case 'sinir_hackor':
    case 'hormon_dj':
    case 'sarkomer_golemi':
    case 'mide_sefi':
    case 'kolesterol_ejderha':
    case 'co_hayalet':
    case 'nefron_tikac':
    case 'menstrual_cark':
    case 'suksesyon_patronu':
    case 'dna_bozucu':
    case 'kod_mutajen':
    case 'yesil_sabotajci':
    case 'karanlik_kloroplast':
    case 'sismonasti':
    case 'ksilem_kurdu':
    case 'kuru_kaktus':
    case 'super_bakteri': {
      const palette: Record<string, { bg: string; body: string; icon: string; badge: string }> = {
        sinir_hackor: { bg: '#CFFAFE', body: '#0891B2', icon: '⚡', badge: '+40 mV!' },
        hormon_dj: { bg: '#FEF3C7', body: '#D97706', icon: '🎛️', badge: 'FEEDBACK!' },
        sarkomer_golemi: { bg: '#FFE4E6', body: '#BE123C', icon: '🦴', badge: 'A=SABİT!' },
        mide_sefi: { bg: '#FFEDD5', body: '#EA580C', icon: '🍳', badge: 'pH 2.0' },
        kolesterol_ejderha: { bg: '#FFE4E6', body: '#E11D48', icon: '❤️‍🔥', badge: 'STARLING' },
        co_hayalet: { bg: '#E2E8F0', body: '#334155', icon: '💨', badge: 'Hb-CO!' },
        nefron_tikac: { bg: '#CFFAFE', body: '#0E7490', icon: '💧', badge: 'ADH YOK!' },
        menstrual_cark: { bg: '#FCE7F3', body: '#DB2777', icon: '⏳', badge: '14. GÜN!' },
        suksesyon_patronu: { bg: '#DCFCE7', body: '#15803D', icon: '🌲', badge: 'K-LİMİT!' },
        dna_bozucu: { bg: '#E0F2FE', body: '#0284C7', icon: '🧬', badge: "3'←5'!" },
        kod_mutajen: { bg: '#FFE4E6', body: '#9F1239', icon: '☢️', badge: 'UAA DUR!' },
        yesil_sabotajci: { bg: '#DCFCE7', body: '#16A34A', icon: '💚', badge: 'YEŞİL IŞIK' },
        karanlik_kloroplast: { bg: '#1E293B', body: '#0F172A', icon: '🌑', badge: '0 ATP!' },
        sismonasti: { bg: '#DCFCE7', body: '#166534', icon: '🪴', badge: 'TURGOR!' },
        ksilem_kurdu: { bg: '#FFEDD5', body: '#C2410C', icon: '🪱', badge: 'TIKAÇ!' },
        kuru_kaktus: { bg: '#FEF3C7', body: '#15803D', icon: '🌵', badge: 'STOMA KİLİT' },
        super_bakteri: { bg: '#FFE4E6', body: '#B91C1C', icon: '🦠', badge: 'DİRENÇLİ!' },
      };
      const p = palette[artId];
      return (
        <svg viewBox="0 0 160 160" width="100%" height="100%">
          <rect width="160" height="160" fill={p.bg} />
          <polygon points="80,14 134,42 138,108 80,144 22,108 26,42" fill={p.body} stroke="#102931" strokeWidth="4.5" strokeLinejoin="round" />
          <circle cx="62" cy="64" r="9" fill="#FFF" stroke="#102931" strokeWidth="3" />
          <circle cx="98" cy="64" r="9" fill="#FFF" stroke="#102931" strokeWidth="3" />
          <circle cx="64" cy="64" r="4" fill="#102931" />
          <circle cx="96" cy="64" r="4" fill="#102931" />
          <path d="M48 48 L72 56 M112 48 L88 56" stroke="#FBBF24" strokeWidth="4" strokeLinecap="round" />
          <text x="80" y="102" textAnchor="middle" fontSize="28">{p.icon}</text>
          <rect x="34" y="114" width="92" height="24" rx="7" fill="#FBBF24" stroke="#102931" strokeWidth="3" />
          <text x="80" y="130" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#102931">{p.badge}</text>
        </svg>
      );
    }
    default:
      return (
        <svg viewBox="0 0 160 160" width="100%" height="100%">
          <rect width="160" height="160" fill="#FFE4E6" />
          <circle cx="80" cy="80" r="48" fill="#E11D48" stroke="#102931" strokeWidth="4.5" />
          <circle cx="62" cy="72" r="9" fill="#FFF" stroke="#102931" strokeWidth="3" />
          <circle cx="98" cy="72" r="9" fill="#FFF" stroke="#102931" strokeWidth="3" />
          <circle cx="64" cy="72" r="4" fill="#102931" />
          <circle cx="96" cy="72" r="4" fill="#102931" />
          <path d="M50 56 L72 64 M110 56 L88 64" stroke="#102931" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M58 104 L70 96 L80 104 L90 96 L102 104" fill="none" stroke="#FFF" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
  }
};

const AllyComicSvg: React.FC<{ id: CharacterId }> = ({ id }) => {
  switch (id) {
    case 'ribo_zom':
      return (
        <svg viewBox="0 0 160 160" width="100%" height="100%">
          <rect width="160" height="160" fill="#FFEDD5" />
          {/* Twin ribosomes */}
          <ellipse cx="52" cy="102" rx="28" ry="22" fill="#EA580C" stroke="#102931" strokeWidth="4" />
          <ellipse cx="52" cy="72" rx="22" ry="18" fill="#FB923C" stroke="#102931" strokeWidth="4" />
          <path d="M32 62 Q52 40 72 62 Z" fill="#FBBF24" stroke="#102931" strokeWidth="3.5" />
          <circle cx="45" cy="74" r="4" fill="#102931" />
          <circle cx="59" cy="74" r="4" fill="#102931" />
          <ellipse cx="108" cy="102" rx="28" ry="22" fill="#D97706" stroke="#102931" strokeWidth="4" />
          <ellipse cx="108" cy="72" rx="22" ry="18" fill="#F59E0B" stroke="#102931" strokeWidth="4" />
          <path d="M88 62 Q108 40 128 62 Z" fill="#22C55E" stroke="#102931" strokeWidth="3.5" />
          <circle cx="101" cy="74" r="4" fill="#102931" />
          <circle cx="115" cy="74" r="4" fill="#102931" />
        </svg>
      );
    case 'bezelye_abi':
      return (
        <svg viewBox="0 0 160 160" width="100%" height="100%">
          <rect width="160" height="160" fill="#DCFCE7" />
          <circle cx="80" cy="84" r="44" fill="#FACC15" stroke="#102931" strokeWidth="4.5" />
          {/* Cool sunglasses */}
          <rect x="46" y="66" width="28" height="16" rx="4" fill="#102931" />
          <rect x="86" y="66" width="28" height="16" rx="4" fill="#102931" />
          <line x1="74" y1="74" x2="86" y2="74" stroke="#102931" strokeWidth="4" />
          <path d="M62 102 Q80 114 98 100" fill="none" stroke="#102931" strokeWidth="4" strokeLinecap="round" />
          <path d="M74 40 Q82 18 102 26 Q90 42 74 40 Z" fill="#22C55E" stroke="#102931" strokeWidth="3" />
        </svg>
      );
    case 'kaptan_lokosit':
      return (
        <svg viewBox="0 0 160 160" width="100%" height="100%">
          <rect width="160" height="160" fill="#FFE4E6" />
          <path d="M80 28 C116 28, 134 56, 128 92 C122 126, 98 136, 80 136 C62 136, 38 126, 32 92 C26 56, 44 28, 80 28 Z" fill="#FFFDF7" stroke="#102931" strokeWidth="4.5" />
          <path d="M40 62 L120 62 L112 42 L48 42 Z" fill="#E11D48" stroke="#102931" strokeWidth="3.5" />
          <circle cx="64" cy="82" r="5" fill="#102931" />
          <circle cx="96" cy="82" r="5" fill="#102931" />
          <path d="M52 72 L74 78 M108 72 L86 78" stroke="#102931" strokeWidth="4" strokeLinecap="round" />
          <path d="M66 106 L94 106" stroke="#102931" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
    case 'kloro_cicek':
      return (
        <svg viewBox="0 0 160 160" width="100%" height="100%">
          <rect width="160" height="160" fill="#DCFCE7" />
          <polygon points="52,140 108,140 116,104 44,104" fill="#EA580C" stroke="#102931" strokeWidth="4" />
          <line x1="80" y1="104" x2="80" y2="62" stroke="#16A34A" strokeWidth="8" strokeLinecap="round" />
          <ellipse cx="56" cy="82" rx="18" ry="10" transform="rotate(-24 56 82)" fill="#22C55E" stroke="#102931" strokeWidth="3.5" />
          <ellipse cx="104" cy="82" rx="18" ry="10" transform="rotate(24 104 82)" fill="#22C55E" stroke="#102931" strokeWidth="3.5" />
          <circle cx="80" cy="54" r="24" fill="#FACC15" stroke="#102931" strokeWidth="4" />
          <circle cx="72" cy="52" r="4" fill="#102931" />
          <circle cx="88" cy="52" r="4" fill="#102931" />
          <path d="M72 64 Q80 70 88 64" fill="none" stroke="#102931" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 160 160" width="100%" height="100%">
          <rect width="160" height="160" fill="#FDF8EC" />
          <circle cx="80" cy="70" r="32" fill="#FDE68A" stroke="#102931" strokeWidth="4" />
          <rect x="52" y="60" width="22" height="14" rx="5" fill="#CFFAFE" stroke="#102931" strokeWidth="3" />
          <rect x="86" y="60" width="22" height="14" rx="5" fill="#CFFAFE" stroke="#102931" strokeWidth="3" />
          <line x1="74" y1="67" x2="86" y2="67" stroke="#102931" strokeWidth="3" />
          <path d="M68 86 Q80 94 92 86" fill="none" stroke="#102931" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M40 144 C44 114, 116 114, 120 144 Z" fill="#102931" />
        </svg>
      );
  }
};

export const CharacterPortrait: React.FC<CharacterPortraitProps> = ({
  character,
  bossArtId,
  emotion = 'normal',
  size = 86,
  talking = false,
  shaking = false,
}) => {
  const member = CAST[character];
  const emo = EMOTION_ICON[emotion];

  return (
    <div
      className={`portrait-frame ${talking ? 'talking' : ''} ${shaking ? 'shake' : ''}`}
      style={{ width: size, height: size }}
    >
      {character === 'boss' && bossArtId ? (
        <BossComicSvg artId={bossArtId} />
      ) : member?.imageUrl ? (
        <img src={member.imageUrl} alt={member.name} />
      ) : (
        <AllyComicSvg id={character} />
      )}
      {emo.text && (
        <span
          className="emotion-tag"
          aria-hidden="true"
          style={{
            background: emo.bg,
            color: emo.color,
            fontFamily: 'var(--font-display)',
            fontWeight: 900,
            fontSize: '0.74rem',
          }}
        >
          {emo.text}
        </span>
      )}
    </div>
  );
};
