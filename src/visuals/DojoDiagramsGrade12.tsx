import React, { useState } from 'react';
import { AudioManager } from '../audio/AudioManager';

export const DojoDiagramsGrade12: React.FC<{ diagramId: string; onInteract: () => void }> = ({
  diagramId,
  onInteract,
}) => {
  switch (diagramId) {
    case 'ep22_dna_fork':
      return <DnaForkDemo onInteract={onInteract} />;
    case 'ep23_central_dogma':
      return <CentralDogmaDemo onInteract={onInteract} />;
    case 'ep24_chloroplast_light':
      return <ChloroplastLightDemo onInteract={onInteract} />;
    case 'ep25_cellular_respiration':
      return <CellularRespirationDemo onInteract={onInteract} />;
    case 'ep26_plant_tropism':
      return <PlantTropismDemo onInteract={onInteract} />;
    case 'ep27_xylem_phloem':
      return <XylemPhloemDemo onInteract={onInteract} />;
    case 'ep28_double_fertilization':
      return <DoubleFertilizationDemo onInteract={onInteract} />;
    case 'ep29_natural_selection':
      return <NaturalSelectionDemo onInteract={onInteract} />;
    case 'ep30_omega_blueprint':
      return <OmegaBlueprintDemo onInteract={onInteract} />;
    default:
      return null;
  }
};

const DnaForkDemo: React.FC<{ onInteract: () => void }> = ({ onInteract }) => {
  const enzymes = [
    { name: '1. Helikaz', desc: 'DNA’nın iki zinciri arasındaki ZAYIF HİDROJEN BAĞLARINI koparıp fermuar gibi açar! (ATP harcar!)' },
    { name: '2. DNA Polimeraz', desc: 'Kalıp zincirin karşısına yeni nükleotitleri daima 5’ → 3’ yönünde ekler! Kesintisiz ve kesintili (Okazaki) zincirleri sentezler!' },
    { name: '3. DNA Ligaz', desc: 'Kesintili (Okazaki) DNA parçaları arasında FOSFODİESTER BAĞI kurarak zinciri eksiksiz birleştirir!' },
  ];
  const [i, setI] = useState(0);
  return (
    <div className="dojo-interactive-box">
      <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
        {enzymes.map((e, idx) => (
          <button key={e.name} type="button" className={`btn btn-sm ${i === idx ? 'btn-aqua' : 'btn-paper'}`} onClick={() => { setI(idx); onInteract(); }}>
            {e.name}
          </button>
        ))}
      </div>
      <div style={{ padding: '0.8rem', borderRadius: 12, border: '2.5px solid #102931', background: '#ECFEFF', fontSize: '0.88rem', fontWeight: 700 }}>
        <strong>{enzymes[i].name}:</strong> {enzymes[i].desc}
      </div>
    </div>
  );
};

const CentralDogmaDemo: React.FC<{ onInteract: () => void }> = ({ onInteract }) => {
  const codons = [
    { dna: 'TAC', mrna: 'AUG', trna: 'UAC', aa: 'Metiyonin (BAŞLANGIÇ KODONU!)' },
    { dna: 'GAA', mrna: 'CUU', trna: 'GAA', aa: 'Lösin Amino Asidi' },
    { dna: 'ATT', mrna: 'UAA', trna: 'YOK!', aa: '🛑 DUR KODONU (UAA / UAG / UGA) → Protein Sentezi BİTER!' },
  ];
  const [i, setI] = useState(0);
  const c = codons[i];
  return (
    <div className="dojo-interactive-box">
      <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
        {codons.map((x, idx) => (
          <button key={x.mrna} type="button" className={`btn btn-sm ${i === idx ? 'btn-amber' : 'btn-paper'}`} onClick={() => { setI(idx); onInteract(); }}>
            mRNA: {x.mrna}
          </button>
        ))}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '0.45rem', textAlign: 'center', fontFamily: 'var(--font-mono)' }}>
        <div style={{ background: '#CFFAFE', border: '2px solid #102931', borderRadius: 10, padding: '0.5rem', fontWeight: 800 }}>
          <div style={{ fontSize: '0.7rem' }}>DNA Kalıp</div>
          <div style={{ fontSize: '1.15rem' }}>{c.dna}</div>
        </div>
        <div style={{ background: '#FEF3C7', border: '2px solid #102931', borderRadius: 10, padding: '0.5rem', fontWeight: 800 }}>
          <div style={{ fontSize: '0.7rem' }}>mRNA Kodon</div>
          <div style={{ fontSize: '1.15rem' }}>{c.mrna}</div>
        </div>
        <div style={{ background: '#DCFCE7', border: '2px solid #102931', borderRadius: 10, padding: '0.5rem', fontWeight: 800 }}>
          <div style={{ fontSize: '0.7rem' }}>tRNA Antikodon</div>
          <div style={{ fontSize: '1.15rem' }}>{c.trna}</div>
        </div>
      </div>
      <div style={{ fontSize: '0.88rem', fontWeight: 800, color: i === 2 ? '#BE123C' : '#14532D' }}>→ {c.aa}</div>
    </div>
  );
};

const ChloroplastLightDemo: React.FC<{ onInteract: () => void }> = ({ onInteract }) => {
  const lights = [
    { id: 'mor', label: '🟣 Mor Işık', rate: 98, color: '#4F46E5', note: 'Klorofil mor ve kırmızı dalga boylarını EN ÇOK soğurur → Fotosentez HIZI ZİRVEDE!' },
    { id: 'kirmizi', label: '🔴 Kırmızı Işık', rate: 90, color: '#E11D48', note: 'Kırmızı ışıkta klorofil yüksek verimle çalışır → Bol O₂ baloncukları!' },
    { id: 'yesil', label: '🟢 Yeşil Işık', rate: 16, color: '#16A34A', note: 'Klorofil yeşil ışığı çoğunlukla YANSITIR → Fotosentez hızı EN DÜŞÜKTÜR (Engelmann Deneyi)!' },
  ];
  const [i, setI] = useState(0);
  const cur = lights[i];
  return (
    <div className="dojo-interactive-box">
      <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
        {lights.map((l, idx) => (
          <button key={l.id} type="button" className={`btn btn-sm ${i === idx ? 'btn-amber' : 'btn-paper'}`} onClick={() => { setI(idx); AudioManager.playSfx('enzyme_lock'); onInteract(); }}>
            {l.label}
          </button>
        ))}
      </div>
      <div style={{ padding: '0.75rem', borderRadius: 12, border: '2.5px solid #102931', background: '#0E2A33', color: '#FDF8EC' }}>
        <div style={{ fontSize: '0.82rem', fontWeight: 800, marginBottom: 4 }}>O₂ Çıkışı / Fotosentez Hızı: %{cur.rate}</div>
        <div style={{ height: 20, background: '#163D49', borderRadius: 9, border: '2px solid #FDF8EC', overflow: 'hidden' }}>
          <div style={{ width: `${cur.rate}%`, height: '100%', background: cur.color, transition: 'width 0.35s' }} />
        </div>
        <div style={{ fontSize: '0.84rem', marginTop: 8, color: '#E2E8F0', fontWeight: 600 }}>{cur.note}</div>
      </div>
    </div>
  );
};

const CellularRespirationDemo: React.FC<{ onInteract: () => void }> = ({ onInteract }) => {
  const modes = [
    { id: 'o2', label: '⚡ O₂’li Solunum', site: 'Sitoplazma (Glikoliz) + Mitokondri (Krebs & ETS)', out: 'CO₂ + H₂O + ~30–32 ATP (Maksimum!)' },
    { id: 'laktik', label: '💪 Laktik Asit Ferm.', site: 'Sadece SİTOPLAZMA (İnsan çizgili kası & yoğurt bakterisi)', out: '2 Laktik Asit + Net 2 ATP — ⚠️ CO₂ ÇIKMAZ!' },
    { id: 'etil', label: '🍞 Etil Alkol Ferm.', site: 'Sadece SİTOPLAZMA (Bira mayası / hamur mayalanması)', out: '2 Etil Alkol + 2 CO₂ + Net 2 ATP!' },
  ];
  const [i, setI] = useState(0);
  const m = modes[i];
  return (
    <div className="dojo-interactive-box">
      <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
        {modes.map((x, idx) => (
          <button key={x.id} type="button" className={`btn btn-sm ${i === idx ? 'btn-primary' : 'btn-paper'}`} onClick={() => { setI(idx); onInteract(); }}>
            {x.label}
          </button>
        ))}
      </div>
      <div style={{ padding: '0.75rem', borderRadius: 12, border: '2.5px solid #102931', background: '#FEF3C7', fontSize: '0.86rem', fontWeight: 700 }}>
        <div><strong>Yer:</strong> {m.site}</div>
        <div style={{ marginTop: 4 }}><strong>Son Ürün &amp; Enerji:</strong> {m.out}</div>
      </div>
    </div>
  );
};

const PlantTropismDemo: React.FC<{ onInteract: () => void }> = ({ onInteract }) => {
  const [sun, setSun] = useState<'left' | 'top' | 'right'>('right');
  const bend = sun === 'left' ? -24 : sun === 'right' ? 24 : 0;
  return (
    <div className="dojo-interactive-box">
      <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
        <button type="button" className={`btn btn-sm ${sun === 'left' ? 'btn-amber' : 'btn-paper'}`} onClick={() => { setSun('left'); onInteract(); }}>☀️ Işık Soldan</button>
        <button type="button" className={`btn btn-sm ${sun === 'top' ? 'btn-amber' : 'btn-paper'}`} onClick={() => { setSun('top'); onInteract(); }}>☀️ Işık Tepeden</button>
        <button type="button" className={`btn btn-sm ${sun === 'right' ? 'btn-amber' : 'btn-paper'}`} onClick={() => { setSun('right'); onInteract(); }}>☀️ Işık Sağdan</button>
      </div>
      <svg viewBox="0 0 360 120" width="100%" style={{ background: '#ECFEFF', borderRadius: 12, border: '2.5px solid #102931' }}>
        <circle cx={sun === 'left' ? 56 : sun === 'right' ? 304 : 180} cy="28" r="18" fill="#FBBF24" stroke="#102931" strokeWidth="3" />
        <path d={`M180,108 Q${180 + bend * 0.5},72 ${180 + bend},42`} fill="none" stroke="#16A34A" strokeWidth="10" strokeLinecap="round" />
        <text x="180" y="116" textAnchor="middle" fontSize="10.5" fontWeight="900" fill="#102931">
          Oksin GÖLGE tarafta birikir → Gölge hücreler daha hızlı uzar → Bitki IŞIĞA yönelir (+Fototropizma)!
        </text>
      </svg>
    </div>
  );
};

const XylemPhloemDemo: React.FC<{ onInteract: () => void }> = ({ onInteract }) => {
  const [open, setOpen] = useState(true);
  return (
    <div className="dojo-interactive-box">
      <button type="button" className={`btn btn-sm ${open ? 'btn-primary' : 'btn-amber'}`} onClick={() => { setOpen((v) => !v); onInteract(); }}>
        {open ? '🔒 Stomayı Kapat (K⁺ Dışarı, Su Çıkar!)' : '☀️ Stomayı Aç (K⁺ İçeri, Turgor Artar!)'}
      </button>
      <div style={{ padding: '0.75rem', borderRadius: 12, border: '2.5px solid #102931', background: open ? '#DCFCE7' : '#FEF3C7', fontSize: '0.86rem', fontWeight: 700 }}>
        {open
          ? '☀️ STOMA AÇIK: Bekçi hücreleri fotosentez yapar + K⁺ alır → Ozmotik basınç artar → Komşudan su çekip TURGOR olur → Stoma açılır, CO₂ girer ve terleme-kohezyon başlar!'
          : '🌙 STOMA KAPALI: Karanlıkta/kuraklıkta ABA artar, K⁺ ve su çıkar → Turgor düşer → Stoma kapanır ve su kaybı önlenir!'}
      </div>
    </div>
  );
};

const DoubleFertilizationDemo: React.FC<{ onInteract: () => void }> = ({ onInteract }) => {
  const [step, setStep] = useState<'zigot' | 'endo'>('zigot');
  return (
    <div className="dojo-interactive-box">
      <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
        <button type="button" className={`btn btn-sm ${step === 'zigot' ? 'btn-primary' : 'btn-paper'}`} onClick={() => { setStep('zigot'); onInteract(); }}>🌱 1. Döllenme (2n Zigot)</button>
        <button type="button" className={`btn btn-sm ${step === 'endo' ? 'btn-amber' : 'btn-paper'}`} onClick={() => { setStep('endo'); onInteract(); }}>🌾 2. Döllenme (3n Endosperm)</button>
      </div>
      <div style={{ padding: '0.75rem', borderRadius: 12, border: '2.5px solid #102931', background: '#DCFCE7', fontSize: '0.87rem', fontWeight: 700 }}>
        {step === 'zigot'
          ? '1. Sperm Çekirdeği (n) + Yumurta (n) → DİPLOİT ZİGOT (2n) → Embriyoyu oluşturur!'
          : '2. Sperm Çekirdeği (n) + 2 Polar Çekirdek (n + n) → TRİPLOİT ENDOSPERM (3n) → Tohumun besi dokusunu oluşturur! (Sadece kapalı tohumlu çiçekli bitkilerde!)'}
      </div>
    </div>
  );
};

const NaturalSelectionDemo: React.FC<{ onInteract: () => void }> = ({ onInteract }) => {
  const [applied, setApplied] = useState(false);
  return (
    <div className="dojo-interactive-box">
      <button type="button" className={`btn btn-sm ${applied ? 'btn-crimson' : 'btn-primary'}`} onClick={() => { setApplied((v) => !v); AudioManager.playSfx('hit_boss'); onInteract(); }}>
        {applied ? '🔄 Başa Al' : '💊 Antibiyotik Uygula ve Doğal Seçilimi İzle!'}
      </button>
      <div style={{ padding: '0.75rem', borderRadius: 12, border: '2.5px solid #102931', background: applied ? '#FFE4E6' : '#DCFCE7', fontSize: '0.87rem', fontWeight: 700 }}>
        {applied
          ? '🦠 Duyarlı yeşil bakteriler öldü; popülasyonda ZATEN ÖNCEDEN VAR OLAN dirençli kırmızı varyasyon hayatta kalıp çoğaldı! ⚠️ Antibiyotik direnç YARATMAZ, dirençli olanı SEÇER!'
          : 'Popülasyonda kalıtsal varyasyon var: 9 duyarlı bakteri + 1 önceden mutasyonla dirençli bakteri!'}
      </div>
    </div>
  );
};

const OmegaBlueprintDemo: React.FC<{ onInteract: () => void }> = ({ onInteract }) => {
  const pillars = [
    { name: 'TYT Temeli (EP 01–12)', desc: 'Temel Bileşikler, Hücre, Canlılar Dünyası, Mitoz-Mayoz, Kalıtım ve Ekosistem %100 seninle!' },
    { name: 'AYT Zirvesi (EP 13–29)', desc: 'İnsan Fizyolojisi (8 Sistem), Ekoloji, DNA-Protein, Fotosentez-Solunum, Bitki ve Adaptasyon hazır!' },
    { name: 'OMEGA MİKRO-BOT Zayıflığı', desc: 'Yaşam mükemmellik değil, ADAPTE OLMAKTIR! Zayıf Genlerini tek tek kırıp insanlığı kurtar!' },
  ];
  const [i, setI] = useState(0);
  return (
    <div className="dojo-interactive-box">
      <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
        {pillars.map((p, idx) => (
          <button key={p.name} type="button" className={`btn btn-sm ${i === idx ? 'btn-crimson' : 'btn-paper'}`} onClick={() => { setI(idx); onInteract(); }}>
            {p.name}
          </button>
        ))}
      </div>
      <div style={{ padding: '0.8rem', borderRadius: 12, border: '2.5px solid #102931', background: '#FEF3C7', fontSize: '0.88rem', fontWeight: 700 }}>
        {pillars[i].desc}
      </div>
    </div>
  );
};
