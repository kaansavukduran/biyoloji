import React, { useState } from 'react';
import { AudioManager } from '../audio/AudioManager';

export const DojoDiagramsGrade11: React.FC<{ diagramId: string; onInteract: () => void }> = ({
  diagramId,
  onInteract,
}) => {
  switch (diagramId) {
    case 'ep13_action_potential':
      return <ActionPotentialDemo onInteract={onInteract} />;
    case 'ep14_endocrine_eye':
      return <EndocrineEyeDemo onInteract={onInteract} />;
    case 'ep15_sarcomere_slide':
      return <SarcomereSlideDemo onInteract={onInteract} />;
    case 'ep16_digestion_map':
      return <DigestionMapDemo onInteract={onInteract} />;
    case 'ep17_starling_heart':
      return <StarlingHeartDemo onInteract={onInteract} />;
    case 'ep18_bohr_lungs':
      return <BohrLungsDemo onInteract={onInteract} />;
    case 'ep19_nephron_map':
      return <NephronMapDemo onInteract={onInteract} />;
    case 'ep20_menstrual_cycle':
      return <MenstrualCycleDemo onInteract={onInteract} />;
    case 'ep21_pop_curves':
      return <PopCurvesDemo onInteract={onInteract} />;
    default:
      return null;
  }
};

const ActionPotentialDemo: React.FC<{ onInteract: () => void }> = ({ onInteract }) => {
  const steps = [
    { label: 'Polarizasyon (-70mV)', desc: 'Dışı (+), içi (−)! Na⁺ dışarıda, K⁺ içeride fazla — Na⁺/K⁺ pompası ATP harcayarak hazırda bekletir!' },
    { label: 'Depolarizasyon (+40mV)', desc: 'Eşik değer aşılınca Na⁺ kapıları açılır, Na⁺ difüzyonla İÇERİ hücum eder → İçi (+), dışı (−) olur!' },
    { label: 'Repolarizasyon (-70mV)', desc: 'Na⁺ kapıları kapanır, K⁺ kapıları açılır → K⁺ dışarı çıkar, yük tekrar dış (+)/iç (−) olur!' },
    { label: 'Sinaps İletimi', desc: 'Akson ucundan Ca²⁺ girişiyle nörotransmitterler (asetilkolin vb.) EKZOSİTOZLA sinaptik boşluğa dökülür — sadece KİMYASAL ve aksondan daha YAVAŞTIR!' },
  ];
  const [i, setI] = useState(0);
  return (
    <div className="dojo-interactive-box">
      <div style={{ display: 'flex', gap: '0.3rem', flexWrap: 'wrap' }}>
        {steps.map((s, idx) => (
          <button key={s.label} type="button" className={`btn btn-sm ${i === idx ? 'btn-aqua' : 'btn-paper'}`} onClick={() => { setI(idx); onInteract(); }}>
            {s.label.split(' ')[0]}
          </button>
        ))}
      </div>
      <svg viewBox="0 0 360 115" width="100%" style={{ background: '#0E2A33', borderRadius: 12, border: '2.5px solid #102931' }}>
        <line x1="20" y1="86" x2="340" y2="86" stroke="#475569" strokeDasharray="4 4" />
        <polyline points="24,86 90,86 145,22 205,98 250,86 335,86" fill="none" stroke="#06B6D4" strokeWidth="4.5" strokeLinejoin="round" />
        {[56, 145, 205, 300].map((cx, idx) => {
          const cy = [86, 22, 98, 86][idx];
          return <circle key={cx} cx={cx} cy={cy} r={i === idx ? 10 : 6} fill={i === idx ? '#FBBF24' : '#06B6D4'} stroke="#FDF8EC" strokeWidth="2.5" />;
        })}
        <text x="180" y="109" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#FBBF24">{steps[i].label}</text>
      </svg>
      <div style={{ fontSize: '0.86rem', fontWeight: 700 }}>{steps[i].desc}</div>
    </div>
  );
};

const EndocrineEyeDemo: React.FC<{ onInteract: () => void }> = ({ onInteract }) => {
  const [mode, setMode] = useState<'sugar' | 'miyop' | 'hiper'>('sugar');
  return (
    <div className="dojo-interactive-box">
      <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
        <button type="button" className={`btn btn-sm ${mode === 'sugar' ? 'btn-amber' : 'btn-paper'}`} onClick={() => { setMode('sugar'); onInteract(); }}>🩸 İnsülin / Glukagon</button>
        <button type="button" className={`btn btn-sm ${mode === 'miyop' ? 'btn-aqua' : 'btn-paper'}`} onClick={() => { setMode('miyop'); onInteract(); }}>👓 Miyop Göz</button>
        <button type="button" className={`btn btn-sm ${mode === 'hiper' ? 'btn-primary' : 'btn-paper'}`} onClick={() => { setMode('hiper'); onInteract(); }}>🔎 Hipermetrop Göz</button>
      </div>
      <div style={{ padding: '0.78rem', borderRadius: 12, border: '2.5px solid #102931', background: '#FFFDF7', fontSize: '0.87rem', fontWeight: 700 }}>
        {mode === 'sugar' && '🍬 Kan şekeri YÜKSELİNCE Pankreas İNSÜLİN salgılar → glikoz hücrelere girer ve karaciğerde glikojene döner (Şeker DÜŞER). Açlıkta şeker DÜŞÜNCE GLUKAGON salgılanır → karaciğerdeki glikojen yıkılıp kana glikoz verilir!'}
        {mode === 'miyop' && '👓 MİYOP: Uzağı net göremez! Göz küresi önden arkaya uzamıştır, görüntü sarı beneğin ÖNÜNE düşer → KALIN KENARLI (IRAKSAK) MERCEK ile düzeltilir! (“MUK” = Miyop-Uzak-Kalın!)'}
        {mode === 'hiper' && '🔎 HİPERMETROP: Yakını net göremez! Göz küresi kısadır, görüntü sarı beneğin ARKASINA düşer → İNCE KENARLI (YAKINSAK) MERCEK ile düzeltilir! (“HYİ” = Hipermetrop-Yakın-İnce!)'}
      </div>
    </div>
  );
};

const SarcomereSlideDemo: React.FC<{ onInteract: () => void }> = ({ onInteract }) => {
  const [contract, setContract] = useState(15);
  const shift = (contract / 100) * 44;
  return (
    <div className="dojo-interactive-box">
      <div className="slider-control">
        <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '0.86rem' }}>
          <span>Huxley Sarkomer Kasılması (Aktin-Miyozin Kaydır!)</span>
          <span style={{ fontFamily: 'var(--font-mono)', color: '#E11D48' }}>%{contract} Kasılı</span>
        </div>
        <input
          type="range"
          min={0}
          max={100}
          value={contract}
          onChange={(e) => { setContract(Number(e.target.value)); onInteract(); }}
        />
      </div>
      <svg viewBox="0 0 360 112" width="100%" style={{ background: '#FFFDF7', borderRadius: 12, border: '2.5px solid #102931' }}>
        {/* Z lines moving inward */}
        <line x1={32 + shift} y1="16" x2={32 + shift} y2="92" stroke="#102931" strokeWidth="6" />
        <line x1={328 - shift} y1="16" x2={328 - shift} y2="92" stroke="#102931" strokeWidth="6" />
        {/* Thin Actin filaments */}
        <line x1={32 + shift} y1="34" x2={152 + shift} y2="34" stroke="#0891B2" strokeWidth="5" />
        <line x1={32 + shift} y1="74" x2={152 + shift} y2="74" stroke="#0891B2" strokeWidth="5" />
        <line x1={328 - shift} y1="34" x2={208 - shift} y2="34" stroke="#0891B2" strokeWidth="5" />
        <line x1={328 - shift} y1="74" x2={208 - shift} y2="74" stroke="#0891B2" strokeWidth="5" />
        {/* Thick Myosin filament (A-band CONSTANT!) */}
        <line x1="108" y1="54" x2="252" y2="54" stroke="#E11D48" strokeWidth="10" strokeLinecap="round" />
        <text x="180" y="106" textAnchor="middle" fontSize="10.5" fontWeight="900" fill="#102931">
          A Bandı (Miyozin): SABİT! • I Bandı &amp; H Bandı: {contract > 65 ? 'DARALDI / KAYBOLDU!' : 'GENİŞ'}
        </text>
      </svg>
    </div>
  );
};

const DigestionMapDemo: React.FC<{ onInteract: () => void }> = ({ onInteract }) => {
  const organs = [
    { id: 'agiz', label: '👄 Ağız (pH ~7)', text: 'Amilaz (pityalin) enzimiyle NİŞASTA/GLİKOJEN kimyasal sindirimi başlar! Protein ve yağ sindirilmez!' },
    { id: 'mide', label: '🧪 Mide (pH ~2)', text: 'HCl asidi pepsinojeni PEPSİN’e çevirir → PROTEİN sindirimi başlar! Karbonhidrat ve yağ sindirilmez!' },
    { id: 'ince', label: '🌀 İnce Bağırsak (pH ~8)', text: 'Safra yağları MEKANİK parçalar (enzim DEĞİL!). Pankreas (amilaz, lipaz, tripsin/kimotripsin) ve ince bağırsak enzimleriyle TÜM besinlerin sindirimi BİTER! Glikoz/AA → KAN kılcalı; Yağ asidi/gliserol (şilomikron) & ADEK → LENF kılcalı!' },
  ];
  const [i, setI] = useState(0);
  return (
    <div className="dojo-interactive-box">
      <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
        {organs.map((o, idx) => (
          <button key={o.id} type="button" className={`btn btn-sm ${i === idx ? 'btn-amber' : 'btn-paper'}`} onClick={() => { setI(idx); onInteract(); }}>
            {o.label}
          </button>
        ))}
      </div>
      <div style={{ padding: '0.75rem', borderRadius: 12, border: '2.5px solid #102931', background: '#FEF3C7', fontSize: '0.87rem', fontWeight: 700 }}>
        {organs[i].text}
      </div>
    </div>
  );
};

const StarlingHeartDemo: React.FC<{ onInteract: () => void }> = ({ onInteract }) => {
  const [view, setView] = useState<'starling' | 'vaccine'>('starling');
  return (
    <div className="dojo-interactive-box">
      <div style={{ display: 'flex', gap: '0.4rem' }}>
        <button type="button" className={`btn btn-sm ${view === 'starling' ? 'btn-crimson' : 'btn-paper'}`} onClick={() => { setView('starling'); onInteract(); }}>❤️ Starling Hipotezi</button>
        <button type="button" className={`btn btn-sm ${view === 'vaccine' ? 'btn-primary' : 'btn-paper'}`} onClick={() => { setView('vaccine'); onInteract(); }}>💉 Aşı vs Serum</button>
      </div>
      {view === 'starling' ? (
        <svg viewBox="0 0 360 112" width="100%" style={{ background: '#FFE4E6', borderRadius: 12, border: '2.5px solid #102931' }}>
          <line x1="30" y1="54" x2="330" y2="54" stroke="#0891B2" strokeWidth="3.5" strokeDasharray="6 4" />
          <line x1="30" y1="24" x2="330" y2="88" stroke="#E11D48" strokeWidth="4.5" />
          <text x="95" y="24" fontSize="10.5" fontWeight="900" fill="#BE123C">Atardamar Ucu: KB(40) &gt; OB(25) → SÜZÜLME!</text>
          <text x="195" y="102" fontSize="10.5" fontWeight="900" fill="#0E7490">Toplardamar Ucu: KB(15) &lt; OB(25) → GERİ EMİLİM!</text>
        </svg>
      ) : (
        <div style={{ padding: '0.75rem', borderRadius: 12, border: '2.5px solid #102931', background: '#DCFCE7', fontSize: '0.86rem', fontWeight: 700 }}>
          💉 <strong>AŞI:</strong> Sağlıklı kişiye verilir, zayıflatılmış ANTİJEN içerir → Bellek hücresi oluşturur → <strong>AKTİF, uzun süreli, koruyucu!</strong><br />
          🛡️ <strong>SERUM:</strong> Hasta kişiye verilir, hazır ANTİKOR içerir → <strong>PASİF, kısa süreli, tedavi edici!</strong>
        </div>
      )}
    </div>
  );
};

const BohrLungsDemo: React.FC<{ onInteract: () => void }> = ({ onInteract }) => {
  const [inhale, setInhale] = useState(true);
  return (
    <div className="dojo-interactive-box">
      <button
        type="button"
        className={`btn btn-sm ${inhale ? 'btn-aqua' : 'btn-amber'}`}
        onClick={() => { setInhale((v) => !v); AudioManager.playSfx('plazmoliz'); onInteract(); }}
      >
        {inhale ? '💨 Soluk VER (Gevşet!)' : '🫁 Soluk AL (Diyaframı Kas!)'}
      </button>
      <div style={{ padding: '0.75rem', borderRadius: 12, border: '2.5px solid #102931', background: inhale ? '#CFFAFE' : '#FEF3C7', fontSize: '0.87rem', fontWeight: 700 }}>
        {inhale ? (
          <>
            <strong>SOLUK ALMA (Aktif, ATP harcanır):</strong> Diyafram ve kaburgalar arası kaslar <strong>KASILIR</strong>, diyafram düzleşir → Göğüs hacmi <strong>ARTAR</strong> → Akciğer iç basıncı <strong>DÜŞER</strong> → Hava içeri dolar!
          </>
        ) : (
          <>
            <strong>SOLUK VERME (Pasif + Geri Yaylanma):</strong> Diyafram <strong>GEVŞER</strong> (kubbeleşir) → Göğüs hacmi <strong>AZALIR</strong> → İç basınç <strong>ARTAR</strong> → Hava dışarı çıkar! (Not: Bohr etkisinde dokuda CO₂↑ → pH↓ → Hemoglobin O₂’yi dokuya bırakır!)
          </>
        )}
      </div>
    </div>
  );
};

const NephronMapDemo: React.FC<{ onInteract: () => void }> = ({ onInteract }) => {
  const parts = [
    { label: '1. Glomerulus → Bowman (Süzülme)', desc: 'Yüksek kan basıncıyla (ATP HARCANMADAN!) su, glikoz, amino asit, tuz ve üre Bowman’a geçer. Kan hücreleri ve plazma proteinleri GEÇEMEZ!' },
    { label: '2. Proksimal Tüp', desc: 'Sağlıklı insanda GLİKOZ ve AMİNO ASİTLERİN %100’ü aktif taşıma/difüzyonla kana GERİ EMİLİR! (İdrarda glikoz varsa şeker hastalığı!)' },
    { label: '3. Henle Kulpu', desc: 'İnen kol SUYA geçirgendir (tuz değil); Çıkan kol TUZA (NaCl) geçirgendir (suya GEÇİRGEN DEĞİL)!' },
    { label: '4. Distal Tüp & Toplama Kanalı', desc: 'ADH (vazopressin) SUYUN geri emilimini, ALDOSTERON ise Na⁺ geri emilimini ve K⁺ atımını artırır! Salgılama (aktif boşaltım) ile ilaç/H⁺/boya idrara atılır!' },
  ];
  const [i, setI] = useState(0);
  return (
    <div className="dojo-interactive-box">
      <div style={{ display: 'flex', gap: '0.3rem', flexWrap: 'wrap' }}>
        {parts.map((p, idx) => (
          <button key={p.label} type="button" className={`btn btn-sm ${i === idx ? 'btn-primary' : 'btn-paper'}`} onClick={() => { setI(idx); onInteract(); }}>
            {p.label.split(' ')[0]} {p.label.split(' ')[1]}
          </button>
        ))}
      </div>
      <div style={{ padding: '0.75rem', borderRadius: 12, border: '2.5px solid #102931', background: '#ECFEFF', fontSize: '0.86rem', fontWeight: 700 }}>
        <strong>{parts[i].label}:</strong> {parts[i].desc}
      </div>
    </div>
  );
};

const MenstrualCycleDemo: React.FC<{ onInteract: () => void }> = ({ onInteract }) => {
  const stages = [
    { day: '1–14. Gün: Folikül Evresi', text: 'Hipofizden FSH salgılanır → Folikül büyür ve ÖSTROJEN salgılar → Rahim duvarı (endometriyum) kalınlaşmaya başlar!' },
    { day: '14. Gün: Ovulasyon (LH PİKİ!)', text: 'Hipofizden LH hormonu ZİRVE yapar → Folikül yırtılır ve yumurta (ikincil oosit) Fallopi tüpüne atılır!' },
    { day: '15–28. Gün: Korpus Luteum', text: 'Yırtılan folikül Korpus Luteum’a dönüşür → Bol PROGESTERON + az östrojen salgılar → Rahim duvarı embriyoyu tutmaya hazır hâle gelir!' },
    { day: 'Döllenme Olmazsa: Menstruasyon', text: 'Korpus luteum bozulur, progesteron düşer → Kalınlaşmış rahim içi tabakası kanamayla dışarı atılır!' },
  ];
  const [i, setI] = useState(0);
  return (
    <div className="dojo-interactive-box">
      <div style={{ display: 'flex', gap: '0.3rem', flexWrap: 'wrap' }}>
        {stages.map((s, idx) => (
          <button key={s.day} type="button" className={`btn btn-sm ${i === idx ? 'btn-crimson' : 'btn-paper'}`} onClick={() => { setI(idx); onInteract(); }}>
            {s.day.split(':')[0]}
          </button>
        ))}
      </div>
      <div style={{ padding: '0.75rem', borderRadius: 12, border: '2.5px solid #102931', background: '#FFE4E6', fontSize: '0.87rem', fontWeight: 700 }}>
        <strong>{stages[i].day}:</strong> {stages[i].text}
      </div>
    </div>
  );
};

const PopCurvesDemo: React.FC<{ onInteract: () => void }> = ({ onInteract }) => {
  const [curve, setCurve] = useState<'S' | 'J'>('S');
  return (
    <div className="dojo-interactive-box">
      <div style={{ display: 'flex', gap: '0.4rem' }}>
        <button type="button" className={`btn btn-sm ${curve === 'S' ? 'btn-primary' : 'btn-paper'}`} onClick={() => { setCurve('S'); onInteract(); }}>📈 S-Tipi (Gerçekçi)</button>
        <button type="button" className={`btn btn-sm ${curve === 'J' ? 'btn-amber' : 'btn-paper'}`} onClick={() => { setCurve('J'); onInteract(); }}>🚀 J-Tipi (Sınırsız)</button>
      </div>
      <svg viewBox="0 0 360 110" width="100%" style={{ background: '#0E2A33', borderRadius: 12, border: '2.5px solid #102931' }}>
        <line x1="25" y1="26" x2="335" y2="26" stroke="#FBBF24" strokeDasharray="5 4" strokeWidth="2" />
        <text x="330" y="20" textAnchor="end" fontSize="10" fontWeight="800" fill="#FBBF24">Taşıma Kapasitesi (K)</text>
        {curve === 'S' ? (
          <path d="M30,96 C110,96 140,30 230,28 L330,28" fill="none" stroke="#22C55E" strokeWidth="4.5" />
        ) : (
          <path d="M30,96 Q160,95 240,18 L275,92" fill="none" stroke="#FB7185" strokeWidth="4.5" />
        )}
        <text x="180" y="106" textAnchor="middle" fontSize="10" fontWeight="800" fill="#CBD5E1">
          {curve === 'S' ? 'Çevre direnci artınca büyüme yavaşlar ve K’da dengelenir!' : 'Hızlı üreme → Kaynak tükenince ani çöküş!'}
        </text>
      </svg>
    </div>
  );
};
