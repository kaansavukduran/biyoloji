import React, { useState } from 'react';
import { AudioManager } from '../audio/AudioManager';
import { DojoDiagramsGrade9 } from './DojoDiagramsGrade9';
import { DojoDiagramsGrade10 } from './DojoDiagramsGrade10';
import { DojoDiagramsGrade11 } from './DojoDiagramsGrade11';
import { DojoDiagramsGrade12 } from './DojoDiagramsGrade12';

interface DojoDiagramProps {
  diagramId: string;
  onInteract?: () => void;
}

export const DojoDiagram: React.FC<DojoDiagramProps> = ({ diagramId, onInteract }) => {
  const trigger = () => {
    AudioManager.playSfx('click');
    onInteract?.();
  };

  if (
    diagramId.startsWith('ep04_') ||
    diagramId.startsWith('ep05_') ||
    diagramId.startsWith('ep06_') ||
    diagramId.startsWith('ep07_')
  ) {
    return <DojoDiagramsGrade9 diagramId={diagramId} onInteract={trigger} />;
  }

  if (
    diagramId.startsWith('ep08_') ||
    diagramId.startsWith('ep09_') ||
    diagramId.startsWith('ep10_') ||
    diagramId.startsWith('ep11_') ||
    diagramId.startsWith('ep12_')
  ) {
    return <DojoDiagramsGrade10 diagramId={diagramId} onInteract={trigger} />;
  }

  if (/^ep(1[3-9]|2[01])_/.test(diagramId)) {
    return <DojoDiagramsGrade11 diagramId={diagramId} onInteract={trigger} />;
  }

  if (/^ep(2[2-9]|30)_/.test(diagramId)) {
    return <DojoDiagramsGrade12 diagramId={diagramId} onInteract={trigger} />;
  }

  switch (diagramId) {
    case 'ep01_living_scanner':
      return <LivingScannerDemo onInteract={trigger} />;
    case 'ep01_metabolism_scale':
      return <MetabolismScaleDemo onInteract={trigger} />;
    case 'ep01_homeostasis_thermo':
      return <HomeostasisThermoDemo onInteract={trigger} />;
    case 'ep02_water_properties':
      return <WaterPropertiesDemo onInteract={trigger} />;
    case 'ep02_dehydration_lab':
      return <DehydrationLabDemo onInteract={trigger} />;
    case 'ep02_carb_lipid_energy':
      return <CarbLipidEnergyDemo onInteract={trigger} />;
    case 'ep03_enzyme_lock':
      return <EnzymeLockDemo onInteract={trigger} />;
    case 'ep03_vitamin_drawer':
      return <VitaminDrawerDemo onInteract={trigger} />;
    case 'ep03_atp_spring':
      return <AtpSpringDemo onInteract={trigger} />;
    default:
      return (
        <div className="dojo-interactive-box" style={{ alignItems: 'center', justifyContent: 'center', minHeight: 220 }}>
          <svg viewBox="0 0 280 140" width="100%" style={{ maxWidth: 280 }}>
            <circle cx="140" cy="70" r="52" fill="#DCFCE7" stroke="#102931" strokeWidth="4" />
            <circle cx="140" cy="70" r="22" fill="#22C55E" stroke="#102931" strokeWidth="3.5" />
            <text x="140" y="75" textAnchor="middle" fontSize="13" fontWeight="900" fill="#102931">BİYO</text>
          </svg>
        </div>
      );
  }
};

/* --- EP 01 DEMOS --- */

const LivingScannerDemo: React.FC<{ onInteract: () => void }> = ({ onInteract }) => {
  const subjects = [
    { id: 'tas', label: '🪨 Kantin Taşı', cell: false, atp: false, homeo: false, verdict: 'CANSIZ! Hücre yok, ATP yok, metabolizma yok!' },
    { id: 'robot', label: '🤖 Dans Eden Robot', cell: false, atp: false, homeo: false, verdict: 'CANSIZ! Hareket ediyor ama hücresel yapısı ve solunumu yok!' },
    { id: 'bakteri', label: '🦠 Tek Hücreli Bakteri', cell: true, atp: true, homeo: true, verdict: 'CANLI! Tek hücreli olsa da ATP üretir, ürer ve homeostazi kurar!' },
    { id: 'fasulye', label: '🌱 Öksüren Fasulye', cell: true, atp: true, homeo: true, verdict: 'CANLI! Çok hücreli, fotosentez + solunum yapar, ışığa yönelir!' },
  ];
  const [idx, setIdx] = useState(0);
  const cur = subjects[idx];

  return (
    <div className="dojo-interactive-box">
      <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
        {subjects.map((s, i) => (
          <button
            key={s.id}
            type="button"
            className={`btn btn-sm ${idx === i ? 'btn-amber' : 'btn-paper'}`}
            onClick={() => {
              setIdx(i);
              onInteract();
            }}
          >
            {s.label}
          </button>
        ))}
      </div>
      <svg viewBox="0 0 360 155" width="100%" style={{ background: '#0E2A33', borderRadius: 12, border: '2.5px solid #102931' }}>
        <rect x="14" y="14" width="128" height="127" rx="12" fill="#163D49" stroke="#22C55E" strokeWidth="2.5" />
        <text x="78" y="88" textAnchor="middle" fontSize="52">
          {cur.label.split(' ')[0]}
        </text>
        <text x="78" y="128" textAnchor="middle" fontSize="11" fontWeight="700" fill="#FDF8EC">
          X-RAY TARAMA
        </text>
        {[
          { y: 36, name: 'Hücresel Yapı', ok: cur.cell },
          { y: 74, name: 'Solunum (ATP)', ok: cur.atp },
          { y: 112, name: 'Homeostazi', ok: cur.homeo },
        ].map((row) => (
          <g key={row.name}>
            <rect x="158" y={row.y - 16} width="186" height="30" rx="8" fill={row.ok ? '#14532D' : '#4C0519'} stroke="#FDF8EC" strokeWidth="1.5" />
            <text x="170" y={row.y + 4} fontSize="12.5" fontWeight="700" fill="#FDF8EC">
              {row.name}
            </text>
            <text x="332" y={row.y + 4} textAnchor="end" fontSize="13" fontWeight="900" fill={row.ok ? '#4ADE80' : '#FDA4AF'}>
              {row.ok ? '✓ VAR' : '✗ YOK'}
            </text>
          </g>
        ))}
      </svg>
      <div style={{ fontWeight: 700, fontSize: '0.9rem', color: cur.cell ? '#14532D' : '#9F1239' }}>
        {cur.verdict}
      </div>
    </div>
  );
};

const MetabolismScaleDemo: React.FC<{ onInteract: () => void }> = ({ onInteract }) => {
  const stages = [
    { id: 'bebek', label: '👶 Bebek / Gençlik', tilt: -14, formula: 'Anabolizma > Katabolizma', desc: 'Yapım yıkımdan fazladır → Büyüme hızla devam eder!' },
    { id: 'yetiskin', label: '🧑 Yetişkinlik', tilt: 0, formula: 'Anabolizma ≈ Katabolizma', desc: 'Yapım ve yıkım dengededir → Kararlı vücut kütlesi!' },
    { id: 'yasli', label: '👴 Yaşlılık', tilt: 14, formula: 'Katabolizma > Anabolizma', desc: 'Yıkım yapımdan fazladır → Hücre yenilenmesi yavaşlar.' },
  ];
  const [idx, setIdx] = useState(0);
  const cur = stages[idx];

  return (
    <div className="dojo-interactive-box">
      <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
        {stages.map((s, i) => (
          <button
            key={s.id}
            type="button"
            className={`btn btn-sm ${idx === i ? 'btn-primary' : 'btn-paper'}`}
            onClick={() => {
              setIdx(i);
              onInteract();
            }}
          >
            {s.label}
          </button>
        ))}
      </div>
      <svg viewBox="0 0 360 155" width="100%" style={{ background: '#FFFDF7', borderRadius: 12, border: '2.5px solid #102931' }}>
        <polygon points="180,142 156,104 204,104" fill="#102931" />
        <g style={{ transformOrigin: '180px 104px', transform: `rotate(${cur.tilt}deg)`, transition: 'transform 0.4s ease' }}>
          <rect x="46" y="96" width="268" height="10" rx="5" fill="#F59E0B" stroke="#102931" strokeWidth="3" />
          <rect x="40" y="54" width="104" height="38" rx="10" fill="#22C55E" stroke="#102931" strokeWidth="3" />
          <text x="92" y="77" textAnchor="middle" fontSize="12" fontWeight="900" fill="#102931">ANABOLİZMA</text>
          <rect x="216" y="54" width="104" height="38" rx="10" fill="#E11D48" stroke="#102931" strokeWidth="3" />
          <text x="268" y="77" textAnchor="middle" fontSize="12" fontWeight="900" fill="#FFF">KATABOLİZMA</text>
        </g>
        <text x="180" y="26" textAnchor="middle" fontSize="15" fontWeight="900" fill="#102931">
          {cur.formula}
        </text>
      </svg>
      <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>{cur.desc}</div>
    </div>
  );
};

const HomeostasisThermoDemo: React.FC<{ onInteract: () => void }> = ({ onInteract }) => {
  const [outside, setOutside] = useState(22);
  const status =
    outside > 32
      ? { mood: '🥵 Terleme Başladı! Damarlar genişler, ısı atılır!', color: '#E11D48' }
      : outside < 8
        ? { mood: '🥶 Titreme Başladı! Kaslar ısı üretir, kıllar dikleşir!', color: '#0891B2' }
        : { mood: '😎 Konfor Bölgesi! İç denge (Homeostazi) rahat!', color: '#16A34A' };

  return (
    <div className="dojo-interactive-box">
      <div className="slider-control">
        <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '0.88rem' }}>
          <span>Dış Ortam Sıcaklığı</span>
          <span style={{ fontFamily: 'var(--font-mono)' }}>{outside}°C</span>
        </div>
        <input
          type="range"
          min={-10}
          max={45}
          value={outside}
          onChange={(e) => {
            setOutside(Number(e.target.value));
            onInteract();
          }}
        />
      </div>
      <svg viewBox="0 0 360 120" width="100%" style={{ background: outside > 32 ? '#FFE4E6' : outside < 8 ? '#CFFAFE' : '#DCFCE7', borderRadius: 12, border: '2.5px solid #102931', transition: 'background 0.3s' }}>
        <text x="82" y="42" textAnchor="middle" fontSize="12" fontWeight="800" fill="#102931">DIŞ ORTAM</text>
        <text x="82" y="82" textAnchor="middle" fontSize="30" fontWeight="900" fill={status.color}>{outside}°C</text>
        <text x="180" y="68" textAnchor="middle" fontSize="28">➡️</text>
        <rect x="218" y="18" width="124" height="84" rx="14" fill="#FFFDF7" stroke="#102931" strokeWidth="3.5" />
        <text x="280" y="42" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#102931">VÜCUT İÇ SICAKLIĞI</text>
        <text x="280" y="80" textAnchor="middle" fontSize="28" fontWeight="900" fill="#16A34A">36.5°C</text>
      </svg>
      <div style={{ fontWeight: 700, fontSize: '0.9rem', color: status.color }}>{status.mood}</div>
    </div>
  );
};

/* --- EP 02 DEMOS --- */

const WaterPropertiesDemo: React.FC<{ onInteract: () => void }> = ({ onInteract }) => {
  const modes = [
    { id: 'koh', label: '💧 Kohezyon', title: 'Su + Su Tutunması', desc: 'Hidrojen bağları su moleküllerini birbirine bağlar → Yüzey gerilimi oluşur, böcekler suda yürür!' },
    { id: 'adh', label: '🌿 Adhezyon', title: 'Su + Boru Çeperi', desc: 'Su başka yüzeylere yapışır → Kılcallıkla 100 metrelik ağaçların tepesine çıkar!' },
    { id: 'oz', label: '🌡️ Yüksek Öz Isı', title: 'Sıcaklık Tamponu', desc: 'Su geç ısınır, geç soğur → Deniz kıyıları ılıman kalır, vücut ısımız ani değişmez!' },
  ];
  const [idx, setIdx] = useState(0);
  const cur = modes[idx];

  return (
    <div className="dojo-interactive-box">
      <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
        {modes.map((m, i) => (
          <button
            key={m.id}
            type="button"
            className={`btn btn-sm ${idx === i ? 'btn-aqua' : 'btn-paper'}`}
            onClick={() => {
              setIdx(i);
              onInteract();
            }}
          >
            {m.label}
          </button>
        ))}
      </div>
      <svg viewBox="0 0 360 125" width="100%" style={{ background: '#ECFEFF', borderRadius: 12, border: '2.5px solid #102931' }}>
        {idx === 0 && (
          <>
            <circle cx="110" cy="68" r="24" fill="#06B6D4" stroke="#102931" strokeWidth="3.5" />
            <circle cx="180" cy="68" r="24" fill="#06B6D4" stroke="#102931" strokeWidth="3.5" />
            <circle cx="250" cy="68" r="24" fill="#06B6D4" stroke="#102931" strokeWidth="3.5" />
            <line x1="134" y1="68" x2="156" y2="68" stroke="#E11D48" strokeWidth="4" strokeDasharray="5 4" />
            <line x1="204" y1="68" x2="226" y2="68" stroke="#E11D48" strokeWidth="4" strokeDasharray="5 4" />
            <text x="110" y="73" textAnchor="middle" fontSize="13" fontWeight="900" fill="#FFF">H₂O</text>
            <text x="180" y="73" textAnchor="middle" fontSize="13" fontWeight="900" fill="#FFF">H₂O</text>
            <text x="250" y="73" textAnchor="middle" fontSize="13" fontWeight="900" fill="#FFF">H₂O</text>
            <text x="180" y="26" textAnchor="middle" fontSize="13" fontWeight="800" fill="#102931">Hidrojen Bağlarıyla Ele Ele!</text>
          </>
        )}
        {idx === 1 && (
          <>
            <rect x="132" y="14" width="12" height="98" fill="#16A34A" stroke="#102931" strokeWidth="3" />
            <rect x="216" y="14" width="12" height="98" fill="#16A34A" stroke="#102931" strokeWidth="3" />
            <circle cx="164" cy="88" r="16" fill="#06B6D4" stroke="#102931" strokeWidth="3" />
            <circle cx="196" cy="54" r="16" fill="#06B6D4" stroke="#102931" strokeWidth="3" />
            <text x="292" y="64" textAnchor="middle" fontSize="12" fontWeight="800" fill="#102931">Çepere</text>
            <text x="292" y="80" textAnchor="middle" fontSize="12" fontWeight="800" fill="#102931">Yapışarak ↑</text>
          </>
        )}
        {idx === 2 && (
          <>
            <rect x="44" y="42" width="120" height="58" rx="12" fill="#0891B2" stroke="#102931" strokeWidth="3.5" />
            <text x="104" y="76" textAnchor="middle" fontSize="14" fontWeight="900" fill="#FFF">SU (+2°C)</text>
            <rect x="196" y="42" width="120" height="58" rx="12" fill="#EA580C" stroke="#102931" strokeWidth="3.5" />
            <text x="256" y="76" textAnchor="middle" fontSize="14" fontWeight="900" fill="#FFF">KARA (+18°C)</text>
            <text x="180" y="25" textAnchor="middle" fontSize="13" fontWeight="800" fill="#102931">Aynı Güneş Altında Sıcaklık Farkı</text>
          </>
        )}
      </svg>
      <div style={{ fontWeight: 700, fontSize: '0.88rem' }}>
        <strong>{cur.title}:</strong> {cur.desc}
      </div>
    </div>
  );
};

const DehydrationLabDemo: React.FC<{ onInteract: () => void }> = ({ onInteract }) => {
  const [bonded, setBonded] = useState(false);

  return (
    <div className="dojo-interactive-box">
      <div style={{ display: 'flex', gap: '0.5rem' }}>
        <button
          type="button"
          className={`btn btn-sm ${bonded ? 'btn-primary' : 'btn-amber'}`}
          onClick={() => {
            setBonded((b) => !b);
            AudioManager.playSfx(bonded ? 'plazmoliz' : 'enzyme_lock');
            onInteract();
          }}
        >
          {bonded ? '💧 Su Ekle → HİDROLİZ ET!' : '🔗 Birleştir → DEHİDRASYON YAP!'}
        </button>
      </div>
      <svg viewBox="0 0 360 135" width="100%" style={{ background: '#FFFDF7', borderRadius: 12, border: '2.5px solid #102931' }}>
        <g style={{ transform: bonded ? 'translateX(26px)' : 'translateX(0px)', transition: 'transform 0.35s ease' }}>
          <polygon points="72,42 104,42 120,70 104,98 72,98 56,70" fill="#FBBF24" stroke="#102931" strokeWidth="3.5" />
          <text x="88" y="75" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#102931">GLİKOZ</text>
        </g>
        <g style={{ transform: bonded ? 'translateX(-26px)' : 'translateX(0px)', transition: 'transform 0.35s ease' }}>
          <polygon points="218,42 250,42 266,70 250,98 218,98 202,70" fill="#FBBF24" stroke="#102931" strokeWidth="3.5" />
          <text x="234" y="75" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#102931">GLİKOZ</text>
        </g>
        {bonded ? (
          <>
            <line x1="144" y1="70" x2="178" y2="70" stroke="#E11D48" strokeWidth="6" strokeLinecap="round" />
            <text x="161" y="56" textAnchor="middle" fontSize="10.5" fontWeight="900" fill="#E11D48">Glikozit Bağı</text>
            <circle cx="312" cy="48" r="22" fill="#06B6D4" stroke="#102931" strokeWidth="3" />
            <text x="312" y="52" textAnchor="middle" fontSize="12" fontWeight="900" fill="#FFF">+H₂O</text>
            <text x="161" y="122" textAnchor="middle" fontSize="13" fontWeight="900" fill="#16A34A">MALTOZ + 1 H₂O (ATP HARCANIR!)</text>
          </>
        ) : (
          <text x="161" y="122" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#0891B2">2 Serbest Monomer (Hidrolizde ATP HARCANMAZ!)</text>
        )}
      </svg>
    </div>
  );
};

const CarbLipidEnergyDemo: React.FC<{ onInteract: () => void }> = ({ onInteract }) => {
  const [sortBy, setSortBy] = useState<'usage' | 'energy'>('usage');
  const bars =
    sortBy === 'usage'
      ? [
          { name: '1. Karbonhidrat (İlk yakıt!)', w: 92, color: '#F59E0B' },
          { name: '2. Lipit / Yağ (İkinci sırada)', w: 64, color: '#EA580C' },
          { name: '3. Protein (En son — yapı taşı!)', w: 34, color: '#E11D48' },
        ]
      : [
          { name: '1. Lipit / Yağ (9.3 kcal/g — En yüksek!)', w: 96, color: '#EA580C' },
          { name: '2. Protein (4.3 kcal/g)', w: 48, color: '#E11D48' },
          { name: '3. Karbonhidrat (4.2 kcal/g)', w: 45, color: '#F59E0B' },
        ];

  return (
    <div className="dojo-interactive-box">
      <div style={{ display: 'flex', gap: '0.45rem' }}>
        <button
          type="button"
          className={`btn btn-sm ${sortBy === 'usage' ? 'btn-primary' : 'btn-paper'}`}
          onClick={() => { setSortBy('usage'); onInteract(); }}
        >
          ⚡ Kullanım Sırası
        </button>
        <button
          type="button"
          className={`btn btn-sm ${sortBy === 'energy' ? 'btn-amber' : 'btn-paper'}`}
          onClick={() => { setSortBy('energy'); onInteract(); }}
        >
          🔥 1 Gram Enerji Miktarı
        </button>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
        {bars.map((b) => (
          <div key={b.name}>
            <div style={{ fontSize: '0.84rem', fontWeight: 700, marginBottom: 3 }}>{b.name}</div>
            <div style={{ height: 22, background: '#E2E8F0', borderRadius: 8, border: '2px solid #102931', overflow: 'hidden' }}>
              <div style={{ width: `${b.w}%`, height: '100%', background: b.color, transition: 'width 0.35s ease' }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

/* --- EP 03 DEMOS --- */

const EnzymeLockDemo: React.FC<{ onInteract: () => void }> = ({ onInteract }) => {
  const [temp, setTemp] = useState(37);
  const denatured = temp >= 58;
  const frozen = temp <= 5;
  const speed = denatured ? 0 : frozen ? 8 : Math.max(10, Math.round(100 - Math.abs(37 - temp) * 3.8));

  return (
    <div className="dojo-interactive-box">
      <div className="slider-control">
        <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '0.88rem' }}>
          <span>Ortam Sıcaklığı (Enzimi Test Et!)</span>
          <span style={{ fontFamily: 'var(--font-mono)', color: denatured ? '#E11D48' : '#16A34A' }}>
            {temp}°C • Hız: %{speed}
          </span>
        </div>
        <input
          type="range"
          min={0}
          max={75}
          value={temp}
          onChange={(e) => {
            const val = Number(e.target.value);
            if (val >= 58 && temp < 58) AudioManager.playSfx('denature');
            setTemp(val);
            onInteract();
          }}
        />
      </div>
      <svg viewBox="0 0 360 132" width="100%" style={{ background: denatured ? '#FFE4E6' : frozen ? '#CFFAFE' : '#DCFCE7', borderRadius: 12, border: '2.5px solid #102931' }}>
        {/* Enzyme cartoon shape */}
        <path
          d={
            denatured
              ? 'M44 96 Q75 40 120 88 Q145 112 162 72 Q178 106 112 114 Q52 118 44 96 Z'
              : 'M52 34 L152 34 L152 56 L118 70 L152 84 L152 106 L52 106 Z'
          }
          fill={denatured ? '#FB7185' : frozen ? '#38BDF8' : '#22C55E'}
          stroke="#102931"
          strokeWidth="4"
          strokeLinejoin="round"
        />
        {/* Enzyme eyes */}
        {denatured ? (
          <>
            <text x="78" y="84" fontSize="18" fontWeight="900" fill="#102931">X</text>
            <text x="108" y="88" fontSize="18" fontWeight="900" fill="#102931">X</text>
          </>
        ) : (
          <>
            <circle cx="80" cy="64" r="5" fill="#102931" />
            <circle cx="102" cy="64" r="5" fill="#102931" />
          </>
        )}
        {/* Substrate wedge */}
        <polygon
          points={denatured ? '230,52 288,52 288,88 230,88 202,70' : '158,54 218,54 218,86 158,86 126,70'}
          fill="#FBBF24"
          stroke="#102931"
          strokeWidth="3.5"
        />
        <text x={denatured ? 256 : 186} y="74" textAnchor="middle" fontSize="11" fontWeight="900" fill="#102931">SUBSTRAT</text>
        <text x="275" y="116" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#102931">
          {denatured ? 'DENATÜRE OLDU! (Geri dönmez!)' : frozen ? 'DONDU (Isınınca çalışır!)' : 'ANAHTAR-KİLİT UYUMU!'}
        </text>
      </svg>
    </div>
  );
};

const VitaminDrawerDemo: React.FC<{ onInteract: () => void }> = ({ onInteract }) => {
  const [group, setGroup] = useState<'adek' | 'bc'>('adek');
  return (
    <div className="dojo-interactive-box">
      <div style={{ display: 'flex', gap: '0.5rem' }}>
        <button type="button" className={`btn btn-sm ${group === 'adek' ? 'btn-amber' : 'btn-paper'}`} onClick={() => { setGroup('adek'); onInteract(); }}>
          🧈 A - D - E - K (Yağda)
        </button>
        <button type="button" className={`btn btn-sm ${group === 'bc' ? 'btn-aqua' : 'btn-paper'}`} onClick={() => { setGroup('bc'); onInteract(); }}>
          💧 B - C (Suda)
        </button>
      </div>
      <div style={{ padding: '0.8rem', borderRadius: 12, border: '2.5px solid #102931', background: group === 'adek' ? '#FEF3C7' : '#CFFAFE', fontWeight: 700, fontSize: '0.9rem' }}>
        {group === 'adek' ? (
          <>
            <div style={{ fontSize: '1.05rem', marginBottom: 4 }}>📦 Karaciğerde DEPOLANIR!</div>
            Eksikliği geç hissedilir; aşırı alımı toksik (zehirli) etki yapabilir. Yağlı besinlerle emilir!
          </>
        ) : (
          <>
            <div style={{ fontSize: '1.05rem', marginBottom: 4 }}>🚿 Depolanmaz — Fazlası İDRARLA ATILIR!</div>
            Günlük düzenli alınmalıdır; eksikliği çabuk ortaya çıkar! (B12 istisna olarak karaciğerde depolanabilir.)
          </>
        )}
      </div>
    </div>
  );
};

const AtpSpringDemo: React.FC<{ onInteract: () => void }> = ({ onInteract }) => {
  const [charged, setCharged] = useState(true);
  return (
    <div className="dojo-interactive-box">
      <button
        type="button"
        className={`btn btn-sm ${charged ? 'btn-amber' : 'btn-primary'}`}
        onClick={() => {
          setCharged((c) => !c);
          AudioManager.playSfx(charged ? 'atp_overdrive' : 'enzyme_lock');
          onInteract();
        }}
      >
        {charged ? '⚡ 3. Fosfatı Kopar! (Defosforilasyon)' : '🔋 Mitokondride Şarj Et! (Fosforilasyon)'}
      </button>
      <svg viewBox="0 0 360 120" width="100%" style={{ background: '#0E2A33', borderRadius: 12, border: '2.5px solid #102931' }}>
        <rect x="20" y="38" width="66" height="44" rx="10" fill="#22C55E" stroke="#FDF8EC" strokeWidth="2.5" />
        <text x="53" y="65" textAnchor="middle" fontSize="11" fontWeight="900" fill="#102931">ADENİN</text>
        <polygon points="104,40 144,40 156,60 144,80 104,80 92,60" fill="#06B6D4" stroke="#FDF8EC" strokeWidth="2.5" />
        <text x="124" y="64" textAnchor="middle" fontSize="11" fontWeight="900" fill="#102931">RİBOZ</text>
        <circle cx="188" cy="60" r="18" fill="#FBBF24" stroke="#FDF8EC" strokeWidth="2.5" />
        <text x="188" y="65" textAnchor="middle" fontSize="13" fontWeight="900" fill="#102931">P</text>
        <circle cx="236" cy="60" r="18" fill="#FBBF24" stroke="#FDF8EC" strokeWidth="2.5" />
        <text x="236" y="65" textAnchor="middle" fontSize="13" fontWeight="900" fill="#102931">P</text>
        <circle
          cx={charged ? 284 : 326}
          cy={charged ? 60 : 34}
          r="18"
          fill={charged ? '#F59E0B' : '#FB7185'}
          stroke="#FDF8EC"
          strokeWidth="2.5"
          style={{ transition: 'all 0.3s ease' }}
        />
        <text x={charged ? 284 : 326} y={charged ? 65 : 39} textAnchor="middle" fontSize="13" fontWeight="900" fill="#102931">P</text>
        <text x="180" y="108" textAnchor="middle" fontSize="12" fontWeight="800" fill="#FBBF24">
          {charged ? 'ATP (Adenozin Trifosfat) — Depolanamaz, Hücreden Hücreye Geçemez!' : 'ADP + Pi + ⚡ ENERJİ AÇIĞA ÇIKTI!'}
        </text>
      </svg>
    </div>
  );
};
