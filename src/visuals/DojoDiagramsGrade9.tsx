import React, { useState } from 'react';
import { AudioManager } from '../audio/AudioManager';

export const DojoDiagramsGrade9: React.FC<{ diagramId: string; onInteract: () => void }> = ({
  diagramId,
  onInteract,
}) => {
  switch (diagramId) {
    case 'ep04_cell_city':
      return <CellCityDemo onInteract={onInteract} />;
    case 'ep04_prokaryot_compare':
      return <ProkaryotCompareDemo onInteract={onInteract} />;
    case 'ep05_osmosis_cell':
      return <OsmosisCellDemo onInteract={onInteract} />;
    case 'ep05_membrane_gates':
      return <MembraneGatesDemo onInteract={onInteract} />;
    case 'ep06_taxonomy_pyramid':
      return <TaxonomyPyramidDemo onInteract={onInteract} />;
    case 'ep06_prokaryot_protist':
      return <ProkaryotProtistDemo onInteract={onInteract} />;
    case 'ep07_six_kingdoms':
      return <SixKingdomsDemo onInteract={onInteract} />;
    case 'ep07_virus_antibiotic':
      return <VirusAntibioticDemo onInteract={onInteract} />;
    default:
      return null;
  }
};

const CellCityDemo: React.FC<{ onInteract: () => void }> = ({ onInteract }) => {
  const organelles = [
    { id: 'ribozom', name: 'Ribozom (ZARSIZ!)', job: 'Protein sentezler! Prokaryot ve ökaryot TÜM canlı hücrelerde ortaktır!', color: '#F59E0B' },
    { id: 'mitokondri', name: 'Mitokondri (Çift Zar)', job: 'Oksijenli solunumla ATP üretir; kendi DNA, RNA ve ribozomu vardır!', color: '#E11D48' },
    { id: 'golgi', name: 'Golgi Aygıtı (Tek Zar)', job: 'Salgı maddelerini paketler, lizozom ve koful oluşturur!', color: '#0891B2' },
    { id: 'lizozom', name: 'Lizozom (Tek Zar)', job: 'Hücre içi sindirim yapar! Zarını patlatırsa OTOLİZ olur! (Gelişmiş bitkide YOK!)', color: '#EA580C' },
    { id: 'kloroplast', name: 'Kloroplast (Çift Zar)', job: 'Bitki ve alglerde fotosentez yapar; kendi DNA, RNA ve ribozomu vardır!', color: '#16A34A' },
  ];
  const [sel, setSel] = useState(0);
  const cur = organelles[sel];

  return (
    <div className="dojo-interactive-box">
      <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
        {organelles.map((o, i) => (
          <button
            key={o.id}
            type="button"
            className={`btn btn-sm ${sel === i ? 'btn-amber' : 'btn-paper'}`}
            onClick={() => { setSel(i); onInteract(); }}
          >
            {o.name.split(' ')[0]}
          </button>
        ))}
      </div>
      <svg viewBox="0 0 360 145" width="100%" style={{ background: '#DCFCE7', borderRadius: 12, border: '3px solid #102931' }}>
        <ellipse cx="180" cy="74" rx="158" ry="62" fill="#FFFDF7" stroke="#16A34A" strokeWidth="5" />
        {/* Nucleus */}
        <circle cx="180" cy="72" r="24" fill="#FEF3C7" stroke="#102931" strokeWidth="3" />
        <text x="180" y="76" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#102931">ÇEKİRDEK</text>
        {/* Organelle clickable spots */}
        <circle cx="88" cy="54" r={sel === 0 ? 15 : 11} fill="#F59E0B" stroke="#102931" strokeWidth="3" style={{ cursor: 'pointer' }} onClick={() => { setSel(0); onInteract(); }} />
        <text x="88" y="34" textAnchor="middle" fontSize="9" fontWeight="800" fill="#102931">Ribozom</text>

        <ellipse cx="96" cy="100" rx={sel === 1 ? 26 : 21} ry="12" fill="#E11D48" stroke="#102931" strokeWidth="3" style={{ cursor: 'pointer' }} onClick={() => { setSel(1); onInteract(); }} />
        <text x="96" y="104" textAnchor="middle" fontSize="8.5" fontWeight="900" fill="#FFF">MİTO</text>

        <rect x="234" y="36" width="44" height="22" rx="8" fill="#0891B2" stroke="#102931" strokeWidth={sel === 2 ? 4 : 2.5} style={{ cursor: 'pointer' }} onClick={() => { setSel(2); onInteract(); }} />
        <text x="256" y="51" textAnchor="middle" fontSize="9" fontWeight="900" fill="#FFF">GOLGİ</text>

        <circle cx="286" cy="96" r={sel === 3 ? 17 : 13} fill="#EA580C" stroke="#102931" strokeWidth="3" style={{ cursor: 'pointer' }} onClick={() => { setSel(3); onInteract(); }} />
        <text x="286" y="100" textAnchor="middle" fontSize="8" fontWeight="900" fill="#FFF">LİZO</text>

        <ellipse cx="230" cy="106" rx={sel === 4 ? 26 : 21} ry="12" fill="#16A34A" stroke="#102931" strokeWidth="3" style={{ cursor: 'pointer' }} onClick={() => { setSel(4); onInteract(); }} />
        <text x="230" y="110" textAnchor="middle" fontSize="8.5" fontWeight="900" fill="#FFF">KLORO</text>
      </svg>
      <div style={{ padding: '0.6rem 0.8rem', borderRadius: 10, border: '2px solid #102931', background: '#FFFDF7', fontSize: '0.88rem', fontWeight: 700 }}>
        <span style={{ color: cur.color }}>{cur.name}:</span> {cur.job}
      </div>
    </div>
  );
};

const ProkaryotCompareDemo: React.FC<{ onInteract: () => void }> = ({ onInteract }) => {
  const types = [
    { id: 'pro', label: '🦠 Prokaryot (Bakteri)', ribo: true, nuc: false, wall: true, chloro: false, centro: false, note: 'Çekirdek ve zarlı organel YOK! DNA sitoplazmada halkasal; tek organeli ZARSIZ RİBOZOM!' },
    { id: 'hayvan', label: '🦁 Ökaryot Hayvan', ribo: true, nuc: true, wall: false, chloro: false, centro: true, note: 'Hücre çeperi ve kloroplast YOK! Sentrozom ve lizozom VAR; glikojen depolar!' },
    { id: 'bitki', label: '🌿 Ökaryot Bitki', ribo: true, nuc: true, wall: true, chloro: true, centro: false, note: 'Selüloz çeper, kloroplast ve büyük merkezi koful VAR! Sentrozom ve lizozom YOK!' },
  ];
  const [idx, setIdx] = useState(0);
  const cur = types[idx];
  const rows = [
    { name: 'Ribozom', ok: cur.ribo },
    { name: 'Çekirdek & Zarlı Organel', ok: cur.nuc },
    { name: 'Hücre Çeperi', ok: cur.wall },
    { name: 'Kloroplast', ok: cur.chloro },
    { name: 'Sentrozom', ok: cur.centro },
  ];
  return (
    <div className="dojo-interactive-box">
      <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
        {types.map((t, i) => (
          <button key={t.id} type="button" className={`btn btn-sm ${idx === i ? 'btn-primary' : 'btn-paper'}`} onClick={() => { setIdx(i); onInteract(); }}>
            {t.label}
          </button>
        ))}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.4rem' }}>
        {rows.map((r) => (
          <div key={r.name} style={{ padding: '0.42rem 0.65rem', borderRadius: 9, border: '2px solid #102931', background: r.ok ? '#DCFCE7' : '#FFE4E6', fontWeight: 700, fontSize: '0.82rem', display: 'flex', justifyContent: 'space-between' }}>
            <span>{r.name}</span>
            <span>{r.ok ? '✅ VAR' : '❌ YOK'}</span>
          </div>
        ))}
      </div>
      <div style={{ fontSize: '0.86rem', fontWeight: 700 }}>{cur.note}</div>
    </div>
  );
};

const OsmosisCellDemo: React.FC<{ onInteract: () => void }> = ({ onInteract }) => {
  const [env, setEnv] = useState<'hiper' | 'izo' | 'hipo'>('izo');
  const [cellType, setCellType] = useState<'animal' | 'plant'>('animal');

  const isBurst = env === 'hipo' && cellType === 'animal';
  const radius = env === 'hiper' ? 26 : env === 'izo' ? 38 : 48;
  const status =
    env === 'hiper'
      ? '💦 PLAZMOLİZ! Çok tuzlu (Hipertonik) ortamda hücre SU KAYBEDİP büzüşür!'
      : env === 'izo'
        ? '⚖️ İZOTONİK DENGE! Giren su = Çıkan su. Hücre şeklini korur!'
        : cellType === 'animal'
          ? '💥 HEMOLİZ! Çeperi olmayan hayvan hücresi saf suda aşırı şişip PATLADI!'
          : '🛡️ TURGOR! Bitki hücresi şişti ama SELÜLOZ ÇEPER sayesinde PATLAMADI!';

  return (
    <div className="dojo-interactive-box">
      <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
        <button type="button" className={`btn btn-sm ${cellType === 'animal' ? 'btn-amber' : 'btn-paper'}`} onClick={() => { setCellType('animal'); onInteract(); }}>🦁 Hayvan Hücresi</button>
        <button type="button" className={`btn btn-sm ${cellType === 'plant' ? 'btn-primary' : 'btn-paper'}`} onClick={() => { setCellType('plant'); onInteract(); }}>🌿 Bitki Hücresi</button>
      </div>
      <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
        <button type="button" className={`btn btn-sm ${env === 'hiper' ? 'btn-crimson' : 'btn-paper'}`} onClick={() => { setEnv('hiper'); AudioManager.playSfx('plazmoliz'); onInteract(); }}>🧂 Hipertonik (Tuzlu)</button>
        <button type="button" className={`btn btn-sm ${env === 'izo' ? 'btn-aqua' : 'btn-paper'}`} onClick={() => { setEnv('izo'); onInteract(); }}>⚖️ İzotonik</button>
        <button type="button" className={`btn btn-sm ${env === 'hipo' ? 'btn-primary' : 'btn-paper'}`} onClick={() => { setEnv('hipo'); AudioManager.playSfx(cellType === 'animal' ? 'denature' : 'enzyme_lock'); onInteract(); }}>💧 Hipotonik (Saf Su)</button>
      </div>
      <svg viewBox="0 0 360 125" width="100%" style={{ background: env === 'hiper' ? '#FEF3C7' : '#ECFEFF', borderRadius: 12, border: '2.5px solid #102931' }}>
        {cellType === 'plant' && (
          <rect x="118" y="14" width="124" height="96" rx="14" fill="none" stroke="#15803D" strokeWidth="7" />
        )}
        <circle
          cx="180"
          cy="62"
          r={radius}
          fill={isBurst ? '#FB7185' : '#38BDF8'}
          stroke="#102931"
          strokeWidth="3.5"
          strokeDasharray={isBurst ? '8 5' : undefined}
          style={{ transition: 'all 0.35s ease' }}
        />
        <text x="180" y="66" textAnchor="middle" fontSize="13" fontWeight="900" fill="#102931">
          {isBurst ? 'BOOM!' : env === 'hiper' ? 'SUUU!' : env === 'hipo' ? 'TURGOR!' : 'DENGE'}
        </text>
      </svg>
      <div style={{ fontSize: '0.86rem', fontWeight: 700, color: isBurst ? '#9F1239' : '#102931' }}>{status}</div>
    </div>
  );
};

const MembraneGatesDemo: React.FC<{ onInteract: () => void }> = ({ onInteract }) => {
  const gates = [
    { id: 'pasif', label: 'Pasif Taşıma (Difüzyon/Osmoz)', atp: 'ATP HARCANMAZ', dir: 'Çoktan → Aza', size: 'Küçük Molekül', note: 'Canlılık şart değildir! O₂, CO₂, glikoz, su yoğunluk farkıyla geçer.' },
    { id: 'aktif', label: 'Aktif Taşıma', atp: 'ATP HARCANIR!', dir: 'Azdan → Çoğa (veya Eşit)', size: 'Küçük Molekül', note: 'Taşıyıcı protein + enzim + ATP gerekir! Sadece CANLI hücrede olur!' },
    { id: 'endo', label: 'Endositoz / Ekzositoz', atp: 'ATP HARCANIR!', dir: 'Yoğunluk farkı ÖNEMSİZ', size: 'BÜYÜK Molekül (Polimer)', note: 'Endositoz zar yüzeyini KÜÇÜLTÜR (çeperli hücre yapamaz!); Ekzositoz zar yüzeyini BÜYÜTÜR (bitki de yapar!).' },
  ];
  const [i, setI] = useState(0);
  const g = gates[i];
  return (
    <div className="dojo-interactive-box">
      <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
        {gates.map((x, idx) => (
          <button key={x.id} type="button" className={`btn btn-sm ${i === idx ? 'btn-amber' : 'btn-paper'}`} onClick={() => { setI(idx); onInteract(); }}>
            {x.label.split(' ')[0]}
          </button>
        ))}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '0.4rem', textAlign: 'center' }}>
        <div style={{ background: '#FEF3C7', border: '2px solid #102931', borderRadius: 9, padding: '0.45rem', fontWeight: 800, fontSize: '0.78rem' }}>{g.atp}</div>
        <div style={{ background: '#CFFAFE', border: '2px solid #102931', borderRadius: 9, padding: '0.45rem', fontWeight: 800, fontSize: '0.78rem' }}>{g.dir}</div>
        <div style={{ background: '#DCFCE7', border: '2px solid #102931', borderRadius: 9, padding: '0.45rem', fontWeight: 800, fontSize: '0.78rem' }}>{g.size}</div>
      </div>
      <div style={{ fontSize: '0.87rem', fontWeight: 700 }}>{g.note}</div>
    </div>
  );
};

const TaxonomyPyramidDemo: React.FC<{ onInteract: () => void }> = ({ onInteract }) => {
  const levels = [
    { name: 'Tür', div: 12, sim: 100, ex: 'Felis catus (Ev kedisi) — Çiftleşince verimli döl verir!' },
    { name: 'Cins', div: 26, sim: 86, ex: 'Felis (Kedigiller cinsi — İkili adlandırmada 1. kelime akrabalığı belirler!)' },
    { name: 'Aile (Familya)', div: 42, sim: 72, ex: 'Felidae (Aslan, kaplan, kedi aynı ailede!)' },
    { name: 'Takım', div: 56, sim: 58, ex: 'Carnivora (Etçiller)' },
    { name: 'Sınıf', div: 70, sim: 44, ex: 'Mammalia (Memeliler)' },
    { name: 'Şube', div: 85, sim: 28, ex: 'Chordata (Omurgalılar)' },
    { name: 'Âlem', div: 100, sim: 14, ex: 'Animalia (Hayvanlar — En çok çeşitlilik, en az ortak özellik!)' },
  ];
  const [idx, setIdx] = useState(0);
  const cur = levels[idx];
  return (
    <div className="dojo-interactive-box">
      <div style={{ display: 'flex', gap: '0.3rem', flexWrap: 'wrap' }}>
        {levels.map((l, i) => (
          <button key={l.name} type="button" className={`btn btn-sm ${idx === i ? 'btn-primary' : 'btn-paper'}`} onClick={() => { setIdx(i); onInteract(); }}>
            {l.name}
          </button>
        ))}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
        <div>
          <div style={{ fontSize: '0.8rem', fontWeight: 800 }}>Birey Sayısı &amp; Çeşitlilik: %{cur.div}</div>
          <div style={{ height: 16, background: '#E2E8F0', borderRadius: 7, border: '2px solid #102931', overflow: 'hidden' }}>
            <div style={{ width: `${cur.div}%`, height: '100%', background: '#F59E0B', transition: 'width 0.3s' }} />
          </div>
        </div>
        <div>
          <div style={{ fontSize: '0.8rem', fontWeight: 800 }}>Ortak Özellik &amp; Protein Benzerliği: %{cur.sim}</div>
          <div style={{ height: 16, background: '#E2E8F0', borderRadius: 7, border: '2px solid #102931', overflow: 'hidden' }}>
            <div style={{ width: `${cur.sim}%`, height: '100%', background: '#16A34A', transition: 'width 0.3s' }} />
          </div>
        </div>
      </div>
      <div style={{ fontSize: '0.86rem', fontWeight: 700 }}>{cur.ex}</div>
    </div>
  );
};

const ProkaryotProtistDemo: React.FC<{ onInteract: () => void }> = ({ onInteract }) => {
  const items = [
    { id: 'bak', label: '🦠 Bakteri', text: 'Prokaryot! Peptidoglikan hücre duvarı, halkasal DNA, plazmit ve zor şartlarda ENDOSPOR (üreme değil, korunma!). Glikojen depolar.' },
    { id: 'ark', label: '🌋 Arke', text: 'Prokaryot! Ekstrem şartlarda (kaynar su, aşırı tuz, metan) yaşar! DNA’sında histon proteini vardır; peptidoglikan çeperi YOKTUR!' },
    { id: 'pro', label: '🔬 Protista', text: 'ÖKARYOT! Amip (yalancı ayak), Paramesyum (sil + çift çekirdek), Öglena (kamçı + hem ototrof hem heterotrof!), Algler, Cıvık mantarlar. Tatlı su türlerinde KONTRAKTİL KOFUL fazla suyu ATP harcayarak atar!' },
  ];
  const [i, setI] = useState(0);
  return (
    <div className="dojo-interactive-box">
      <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
        {items.map((x, idx) => (
          <button key={x.id} type="button" className={`btn btn-sm ${i === idx ? 'btn-aqua' : 'btn-paper'}`} onClick={() => { setI(idx); onInteract(); }}>
            {x.label}
          </button>
        ))}
      </div>
      <div style={{ padding: '0.75rem', borderRadius: 12, border: '2.5px solid #102931', background: '#FFFDF7', fontSize: '0.88rem', fontWeight: 700 }}>
        {items[i].text}
      </div>
    </div>
  );
};

const SixKingdomsDemo: React.FC<{ onInteract: () => void }> = ({ onInteract }) => {
  const groups = [
    { id: 'mantar', label: '🍄 Mantarlar', text: 'Ökaryot, KİTİN çeperli, GLİKOJEN depolar! Asla fotosentez yapmaz (tamamı heterotrof — çoğu ayrıştırıcıdır!). Maya hariç hif & miselyumludur.' },
    { id: 'bitki', label: '🌳 Bitkiler', text: 'Ökaryot, SELÜLOZ çeperli, NİŞASTA depolar! Tam parazitler hariç kloroplastla fotosentez yaparlar.' },
    { id: 'hayvan', label: '🦅 Hayvanlar', text: 'Ökaryot, çepersiz, heterotrof, GLİKOJEN depolar! Omurgalılar: Balık (2 odacık) → Kurbağa (3) → Sürüngen (3) → Kuş (4, sıcakkanlı) → Memeli (4, kaslı diyafram, olgun alyuvar çekirdeksiz, süt bezi!).' },
  ];
  const [i, setI] = useState(0);
  return (
    <div className="dojo-interactive-box">
      <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
        {groups.map((x, idx) => (
          <button key={x.id} type="button" className={`btn btn-sm ${i === idx ? 'btn-primary' : 'btn-paper'}`} onClick={() => { setI(idx); onInteract(); }}>
            {x.label}
          </button>
        ))}
      </div>
      <div style={{ padding: '0.75rem', borderRadius: 12, border: '2.5px solid #102931', background: '#DCFCE7', fontSize: '0.88rem', fontWeight: 700 }}>
        {groups[i].text}
      </div>
    </div>
  );
};

const VirusAntibioticDemo: React.FC<{ onInteract: () => void }> = ({ onInteract }) => {
  const [target, setTarget] = useState<'none' | 'bacteria' | 'virus'>('none');
  return (
    <div className="dojo-interactive-box">
      <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
        <button
          type="button"
          className="btn btn-sm btn-primary"
          onClick={() => { setTarget('bacteria'); AudioManager.playSfx('hit_boss'); onInteract(); }}
        >
          💊 Bakteriye Antibiyotik Ver!
        </button>
        <button
          type="button"
          className="btn btn-sm btn-crimson"
          onClick={() => { setTarget('virus'); AudioManager.playSfx('wrong'); onInteract(); }}
        >
          💊 Virüse Antibiyotik Ver!
        </button>
      </div>
      <div style={{ padding: '0.8rem', borderRadius: 12, border: '2.5px solid #102931', background: target === 'virus' ? '#FFE4E6' : target === 'bacteria' ? '#DCFCE7' : '#FFFDF7', fontWeight: 700, fontSize: '0.88rem' }}>
        {target === 'none' && 'Test etmek için yukarıdan bir hedefe antibiyotik uygula!'}
        {target === 'bacteria' && '💥 BAKTERİ ÖLDÜ! Çünkü bakterinin hücre çeperi, ribozomu ve kendi metabolizması vardır — antibiyotik bunları hedefler!'}
        {target === 'virus' && '😈 KRAL VİRÜS-X KAHKAHA ATIYOR! Virüslerde hücre zarı, sitoplazma, ribozom ve metabolizma YOKTUR — antibiyotik virüse ASLA etki etmez! Sadece DNA veya RNA + protein kılıftan oluşurlar ve zorunlu hücre içi parazittirler!'}
      </div>
    </div>
  );
};
