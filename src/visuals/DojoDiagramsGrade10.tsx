import React, { useState } from 'react';
import { AudioManager } from '../audio/AudioManager';

export const DojoDiagramsGrade10: React.FC<{ diagramId: string; onInteract: () => void }> = ({
  diagramId,
  onInteract,
}) => {
  switch (diagramId) {
    case 'ep08_mitosis_phases':
      return <MitosisPhasesDemo onInteract={onInteract} />;
    case 'ep08_asexual_modes':
      return <AsexualModesDemo onInteract={onInteract} />;
    case 'ep09_meiosis_graph':
      return <MeiosisGraphDemo onInteract={onInteract} />;
    case 'ep10_blood_lab':
      return <BloodLabDemo onInteract={onInteract} />;
    case 'ep10_punnett_live':
      return <PunnettLiveDemo onInteract={onInteract} />;
    case 'ep11_pedigree_lab':
      return <PedigreeLabDemo onInteract={onInteract} />;
    case 'ep12_energy_pyramid':
      return <EnergyPyramidDemo onInteract={onInteract} />;
    case 'ep12_nitrogen_cycle':
      return <NitrogenCycleDemo onInteract={onInteract} />;
    default:
      return null;
  }
};

const MitosisPhasesDemo: React.FC<{ onInteract: () => void }> = ({ onInteract }) => {
  const phases = [
    { id: 'int', label: 'İnterfaz (S)', desc: 'DNA kendini eşler (2x→4x), ATP ve protein sentezi zirvede! Hayvanda sentrozom eşlenir.' },
    { id: 'pro', label: 'Profaz', desc: 'Kromatin kısalıp kromozom olur, çekirdek zarı erir, iğ iplikleri oluşur.' },
    { id: 'met', label: 'Metafaz', desc: 'Kromozomlar ekvator düzleminde TEK SIRA dizilir — Karyotip (sayım) için en net evre!' },
    { id: 'ana', label: 'Anafaz', desc: 'KARDEŞ KROMATİTLER ayrılır! Geçici olarak kromozom sayısı 2 katına çıkar (2n → 4n)!' },
    { id: 'tel', label: 'Telofaz & Sitokinez', desc: 'Çekirdek zarı yeniden oluşur. Hayvanda BOĞUMLANMA, bitkide ARA LAMEL ile 2 özdeş hücre!' },
  ];
  const [i, setI] = useState(0);
  return (
    <div className="dojo-interactive-box">
      <div style={{ display: 'flex', gap: '0.3rem', flexWrap: 'wrap' }}>
        {phases.map((p, idx) => (
          <button key={p.id} type="button" className={`btn btn-sm ${i === idx ? 'btn-amber' : 'btn-paper'}`} onClick={() => { setI(idx); onInteract(); }}>
            {p.label}
          </button>
        ))}
      </div>
      <svg viewBox="0 0 360 120" width="100%" style={{ background: '#0E2A33', borderRadius: 12, border: '2.5px solid #102931' }}>
        <ellipse cx="180" cy="60" rx={i === 4 ? 132 : 105} ry="46" fill="#163D49" stroke="#22C55E" strokeWidth="3.5" />
        {i === 0 && <circle cx="180" cy="60" r="28" fill="#FEF3C7" stroke="#FBBF24" strokeWidth="3" />}
        {i === 1 && (
          <>
            <path d="M150 42 L170 72 M170 42 L150 72" stroke="#FBBF24" strokeWidth="5" strokeLinecap="round" />
            <path d="M192 48 L212 78 M212 48 L192 78" stroke="#38BDF8" strokeWidth="5" strokeLinecap="round" />
          </>
        )}
        {i === 2 && (
          <>
            <line x1="180" y1="16" x2="180" y2="104" stroke="#94A3B8" strokeDasharray="4 4" strokeWidth="2" />
            <path d="M170 30 L190 48 M190 30 L170 48" stroke="#FBBF24" strokeWidth="5" strokeLinecap="round" />
            <path d="M170 70 L190 88 M190 70 L170 88" stroke="#38BDF8" strokeWidth="5" strokeLinecap="round" />
          </>
        )}
        {i === 3 && (
          <>
            <path d="M115 36 L130 48 L115 60" fill="none" stroke="#FBBF24" strokeWidth="5" strokeLinecap="round" />
            <path d="M115 66 L130 78 L115 90" fill="none" stroke="#38BDF8" strokeWidth="5" strokeLinecap="round" />
            <path d="M245 36 L230 48 L245 60" fill="none" stroke="#FBBF24" strokeWidth="5" strokeLinecap="round" />
            <path d="M245 66 L230 78 L245 90" fill="none" stroke="#38BDF8" strokeWidth="5" strokeLinecap="round" />
          </>
        )}
        {i === 4 && (
          <>
            <circle cx="122" cy="60" r="24" fill="#DCFCE7" stroke="#102931" strokeWidth="3" />
            <circle cx="238" cy="60" r="24" fill="#DCFCE7" stroke="#102931" strokeWidth="3" />
            <line x1="180" y1="16" x2="180" y2="104" stroke="#FBBF24" strokeWidth="5" strokeDasharray="6 4" />
          </>
        )}
        <text x="180" y="113" textAnchor="middle" fontSize="11" fontWeight="800" fill="#FBBF24">{phases[i].label}</text>
      </svg>
      <div style={{ fontSize: '0.86rem', fontWeight: 700 }}>{phases[i].desc}</div>
    </div>
  );
};

const AsexualModesDemo: React.FC<{ onInteract: () => void }> = ({ onInteract }) => {
  const modes = [
    { id: 'bol', label: 'Bölünerek', desc: 'Bakteri, Amip, Paramesyum! Bakteride iğ ipliği oluşmadığı için mitoz değil “basit ikiye bölünme”dir!' },
    { id: 'tom', label: 'Tomurcuklanma', desc: 'Bira mayası, Hidra, Mercan! Ana bireyden çıkan çıkıntı yeni birey olur.' },
    { id: 'rej', label: 'Rejenerasyon', desc: 'Planarya ve deniz yıldızında üreme; kertenkele kuyruğunda sadece organ onarımıdır (üreme DEĞİL)!' },
    { id: 'par', label: 'Partenogenez', desc: 'Bal arılarında döllenmemiş yumurta (n) MİTOZLA gelişip HAPLOİT (n) ERKEK ARI olur! Erkek arılar spermi MİTOZLA üretir!' },
    { id: 'vej', label: 'Vejetatif', desc: 'Bitkilerde çelikle, aşılama, yumru (patates), sürünücü gövde (çilek) ile kalıtsal olarak özdeş bireyler!' },
  ];
  const [i, setI] = useState(0);
  return (
    <div className="dojo-interactive-box">
      <div style={{ display: 'flex', gap: '0.3rem', flexWrap: 'wrap' }}>
        {modes.map((m, idx) => (
          <button key={m.id} type="button" className={`btn btn-sm ${i === idx ? 'btn-primary' : 'btn-paper'}`} onClick={() => { setI(idx); onInteract(); }}>
            {m.label}
          </button>
        ))}
      </div>
      <div style={{ padding: '0.75rem', borderRadius: 12, border: '2.5px solid #102931', background: '#DCFCE7', fontSize: '0.88rem', fontWeight: 700 }}>
        {modes[i].desc}
      </div>
    </div>
  );
};

const MeiosisGraphDemo: React.FC<{ onInteract: () => void }> = ({ onInteract }) => {
  const pts = [
    { id: 'g1', label: 'Başlangıç (2n)', dna: '2x', chrom: '2n', note: 'Diploit üreme ana hücresi henüz bölünmeye başlamadı.' },
    { id: 's', label: 'İnterfaz S', dna: '4x', chrom: '2n', note: 'DNA 2 katına çıktı (4x), ama kromozom sayısı hâlâ 2n!' },
    { id: 'm1', label: 'Mayoz I Sonu', dna: '2x', chrom: 'n', note: 'HOMOLOG KROMOZOMLAR ayrıldı (Profaz I’de Krossing-Over olabilir)! Kromozom sayısı yarıya indi (2n → n)!' },
    { id: 'm2', label: 'Mayoz II Sonu', dna: 'x', chrom: 'n', note: 'KARDEŞ KROMATİTLER ayrıldı! 4 adet kalıtsal olarak FARKLI haploit (n, x DNA) gamet oluştu!' },
  ];
  const [i, setI] = useState(0);
  const cur = pts[i];
  return (
    <div className="dojo-interactive-box">
      <div style={{ display: 'flex', gap: '0.3rem', flexWrap: 'wrap' }}>
        {pts.map((p, idx) => (
          <button key={p.id} type="button" className={`btn btn-sm ${i === idx ? 'btn-amber' : 'btn-paper'}`} onClick={() => { setI(idx); onInteract(); }}>
            {p.label}
          </button>
        ))}
      </div>
      <svg viewBox="0 0 360 120" width="100%" style={{ background: '#0E2A33', borderRadius: 12, border: '2.5px solid #102931' }}>
        {/* DNA curve 2x -> 4x -> 2x -> x */}
        <polyline points="36,72 110,28 215,72 320,98" fill="none" stroke="#FBBF24" strokeWidth="4.5" strokeLinejoin="round" />
        {[36, 110, 215, 320].map((cx, idx) => {
          const cy = [72, 28, 72, 98][idx];
          return <circle key={cx} cx={cx} cy={cy} r={i === idx ? 10 : 6} fill={i === idx ? '#22C55E' : '#FBBF24'} stroke="#FDF8EC" strokeWidth="2.5" />;
        })}
        <text x="180" y="20" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#86EFAC">
          DNA: {cur.dna}  |  KROMOZOM: {cur.chrom}
        </text>
        <text x="36" y="112" textAnchor="middle" fontSize="9.5" fill="#CBD5E1">G1</text>
        <text x="110" y="112" textAnchor="middle" fontSize="9.5" fill="#CBD5E1">S (4x)</text>
        <text x="215" y="112" textAnchor="middle" fontSize="9.5" fill="#CBD5E1">Mayoz I</text>
        <text x="320" y="112" textAnchor="middle" fontSize="9.5" fill="#CBD5E1">Mayoz II</text>
      </svg>
      <div style={{ fontSize: '0.86rem', fontWeight: 700 }}>{cur.note}</div>
    </div>
  );
};

const BloodLabDemo: React.FC<{ onInteract: () => void }> = ({ onInteract }) => {
  const samples = [
    { group: 'A Rh+', a: true, b: false, d: true, geno: 'AA / A0 ve RR / Rr', desc: 'Anti-A ve Anti-D’de ÇÖKELME var → A ve Rh antijenleri mevcut!' },
    { group: 'B Rh−', a: false, b: true, d: false, geno: 'BB / B0 ve rr', desc: 'Sadece Anti-B’de çökelme var → B antijeni var, Rh antijeni YOK!' },
    { group: 'AB Rh+', a: true, b: true, d: true, geno: 'AB (Eş Baskın!) ve RR / Rr', desc: 'Üçünde de çökelme var! A ve B birbirine EŞ BASKINDIR!' },
    { group: '0 Rh−', a: false, b: false, d: false, geno: '00 ve rr', desc: 'Hiçbirinde çökelme YOK! Ne A, ne B, ne de Rh antijeni taşır!' },
  ];
  const [idx, setIdx] = useState(0);
  const s = samples[idx];
  return (
    <div className="dojo-interactive-box">
      <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
        {samples.map((x, i) => (
          <button key={x.group} type="button" className={`btn btn-sm ${idx === i ? 'btn-crimson' : 'btn-paper'}`} onClick={() => { setIdx(i); AudioManager.playSfx('enzyme_lock'); onInteract(); }}>
            🩸 {x.group}
          </button>
        ))}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '0.5rem', textAlign: 'center' }}>
        {[
          { label: 'Anti-A', clump: s.a },
          { label: 'Anti-B', clump: s.b },
          { label: 'Anti-D (Rh)', clump: s.d },
        ].map((drop) => (
          <div key={drop.label} style={{ padding: '0.55rem', borderRadius: 12, border: '2.5px solid #102931', background: drop.clump ? '#FFE4E6' : '#FFFDF7' }}>
            <div style={{ fontWeight: 800, fontSize: '0.82rem' }}>{drop.label}</div>
            <div style={{ fontSize: '1.5rem', margin: '4px 0' }}>{drop.clump ? '🔴🟣🔴' : '🔴'}</div>
            <div style={{ fontSize: '0.75rem', fontWeight: 800, color: drop.clump ? '#BE123C' : '#16A34A' }}>
              {drop.clump ? 'ÇÖKELME VAR!' : 'Çökelme Yok'}
            </div>
          </div>
        ))}
      </div>
      <div style={{ fontSize: '0.85rem', fontWeight: 700 }}>
        Genotip: <code>{s.geno}</code> — {s.desc}
      </div>
    </div>
  );
};

const PunnettLiveDemo: React.FC<{ onInteract: () => void }> = ({ onInteract }) => {
  const crosses = [
    { label: 'Aa × Aa (Monohibrit)', cells: ['AA', 'Aa', 'Aa', 'aa'], summary: 'Fenotip oranı 3 : 1 (%75 Baskın, %25 Çekinik) • Genotip oranı 1 : 2 : 1!' },
    { label: 'Aa × aa (Kontrol Çaprazı)', cells: ['Aa', 'Aa', 'aa', 'aa'], summary: 'Baskın fenotipli bireyin homozigot mu heterozigot mu olduğunu anlamak için çekinik (aa) ile çaprazlanır! %50:%50!' },
  ];
  const [i, setI] = useState(0);
  const c = crosses[i];
  return (
    <div className="dojo-interactive-box">
      <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
        {crosses.map((x, idx) => (
          <button key={x.label} type="button" className={`btn btn-sm ${i === idx ? 'btn-primary' : 'btn-paper'}`} onClick={() => { setI(idx); onInteract(); }}>
            {x.label}
          </button>
        ))}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.45rem', maxWidth: 260, margin: '0 auto', width: '100%' }}>
        {c.cells.map((cell, idx) => (
          <div key={idx} style={{ padding: '0.65rem', textAlign: 'center', fontFamily: 'var(--font-mono)', fontSize: '1.15rem', fontWeight: 800, borderRadius: 10, border: '2.5px solid #102931', background: cell === 'aa' ? '#FEF3C7' : '#DCFCE7' }}>
            {cell}
          </div>
        ))}
      </div>
      <div style={{ fontSize: '0.86rem', fontWeight: 700 }}>{c.summary}</div>
    </div>
  );
};

const PedigreeLabDemo: React.FC<{ onInteract: () => void }> = ({ onInteract }) => {
  const [mode, setMode] = useState<'xrec' | 'autorec'>('xrec');
  return (
    <div className="dojo-interactive-box">
      <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
        <button type="button" className={`btn btn-sm ${mode === 'xrec' ? 'btn-crimson' : 'btn-paper'}`} onClick={() => { setMode('xrec'); onInteract(); }}>
          👁️ X’e Bağlı Çekinik (Renk Körlüğü)
        </button>
        <button type="button" className={`btn btn-sm ${mode === 'autorec' ? 'btn-amber' : 'btn-paper'}`} onClick={() => { setMode('autorec'); onInteract(); }}>
          🧬 Otozomal Çekinik (aa)
        </button>
      </div>
      <div style={{ padding: '0.75rem', borderRadius: 12, border: '2.5px solid #102931', background: '#FFFDF7', fontSize: '0.88rem', fontWeight: 700 }}>
        {mode === 'xrec' ? (
          <>
            <div>🟥 <strong>Altın Kural 1:</strong> Hasta kız çocuğu (<code>XʳXʳ</code>) varsa <strong>BABASI KESİN HASTADIR (XʳY)</strong>!</div>
            <div style={{ marginTop: 4 }}>🟦 <strong>Altın Kural 2:</strong> Anne hasta (<code>XʳXʳ</code>) ise <strong>TÜM ERKEK ÇOCUKLARI KESİN HASTADIR</strong>! (Çünkü erkek X’i anneden, Y’yi babadan alır!)</div>
          </>
        ) : (
          <>
            <div>🟨 <strong>Altın Kural:</strong> İki sağlıklı anne-babadan (<code>Aa × Aa</code>) hasta çocuk (<code>aa</code>) doğuyorsa, bu özellik kesinlikle <strong>ÇEKİNİK</strong> taşınıyordur ve anne-baba HETEROZİGOT (taşıyıcı) demektir!</div>
          </>
        )}
      </div>
    </div>
  );
};

const EnergyPyramidDemo: React.FC<{ onInteract: () => void }> = ({ onInteract }) => {
  const tiers = [
    { name: '4. Son Tüketici (Kartal)', energy: '10 kcal', ddt: '1000x ZEHİR! ☠️', w: 36, color: '#E11D48' },
    { name: '3. İkincil Tüketici (Büyük Balık)', energy: '100 kcal', ddt: '100x Zehir', w: 56, color: '#EA580C' },
    { name: '2. Birincil Tüketici (Küçük Balık)', energy: '1.000 kcal', ddt: '10x Zehir', w: 76, color: '#F59E0B' },
    { name: '1. Üretici (Fitoplankton / Bitki)', energy: '10.000 kcal', ddt: '1x Zehir', w: 100, color: '#16A34A' },
  ];
  const [sel, setSel] = useState(3);
  return (
    <div className="dojo-interactive-box">
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', alignItems: 'center' }}>
        {tiers.map((t, i) => (
          <button
            key={t.name}
            type="button"
            onClick={() => { setSel(i); onInteract(); }}
            style={{
              width: `${t.w}%`,
              background: t.color,
              color: i === 2 ? '#102931' : '#FFF',
              border: `2.5px solid ${sel === i ? '#FBBF24' : '#102931'}`,
              borderRadius: 9,
              padding: '0.35rem 0.6rem',
              fontWeight: 800,
              fontSize: '0.78rem',
              cursor: 'pointer',
            }}
          >
            {t.name}
          </button>
        ))}
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.55rem 0.8rem', borderRadius: 10, border: '2px solid #102931', background: '#FFFDF7', fontWeight: 800, fontSize: '0.85rem' }}>
        <span style={{ color: '#16A34A' }}>⚡ Aktarılan Enerji (%10): {tiers[sel].energy}</span>
        <span style={{ color: '#E11D48' }}>☠️ Biyolojik Birikim: {tiers[sel].ddt}</span>
      </div>
    </div>
  );
};

const NitrogenCycleDemo: React.FC<{ onInteract: () => void }> = ({ onInteract }) => {
  const steps = [
    { id: 'fix', label: '⚡ Azot Bağlama', desc: 'Yıldırım ve baklagil köklerindeki bakteriler havadaki serbest N₂’yi toprağa bağlar.' },
    { id: 'nit', label: '🔄 Nitrifikasyon', desc: 'Kemosentetik nitrifikasyon bakterileri amonyağı (NH₃) önce nitrite, sonra bitkilerin alabileceği NİTRATA (NO₃⁻) çevirir! (Toprağı zenginleştirir!)' },
    { id: 'denit', label: '💨 Denitrifikasyon', desc: 'Oksijensiz ortamda yaşayan bakteriler nitratı tekrar havaya N₂ gazı olarak salar (Toprağın azotunu AZALTIR!).' },
    { id: 'ayr', label: '🍄 Ayrıştırıcılar (Saprofit)', desc: 'Ölü organik atıkları parçalayıp tekrar amonyağa (NH₃) dönüştürerek döngüyü ayakta tutar!' },
  ];
  const [i, setI] = useState(0);
  return (
    <div className="dojo-interactive-box">
      <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
        {steps.map((s, idx) => (
          <button key={s.id} type="button" className={`btn btn-sm ${i === idx ? 'btn-aqua' : 'btn-paper'}`} onClick={() => { setI(idx); onInteract(); }}>
            {s.label}
          </button>
        ))}
      </div>
      <div style={{ padding: '0.75rem', borderRadius: 12, border: '2.5px solid #102931', background: '#ECFEFF', fontSize: '0.88rem', fontWeight: 700 }}>
        {steps[i].desc}
      </div>
    </div>
  );
};
