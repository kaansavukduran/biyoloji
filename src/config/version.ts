export const APP_VERSION = '1.0.0';
export const APP_CODENAME = 'Tam Sürüm — 30/30 Epizot, 19/19 YKS Arena & Adaptif Final!';

export interface ReleaseNote {
  version: string;
  title: string;
  highlights: string[];
}

export const RELEASE_NOTES: ReleaseNote[] = [
  {
    version: '1.0.0',
    title: 'Tam Sürüm v1.0.0 — İnteraktif 2D Harita, YKS 19/19 Boss Rush & Cila',
    highlights: [
      'İnteraktif 2D SVG Yolculuk Haritası (TYT Adası & AYT Kulesi) + haritada Zayıf Gen “Mutant Pusu” uyarıları!',
      'Gerçek ÖSYM dağılımlı YKS 19/19 Deneme Arenası (6 TYT + 13 AYT + Zayıf Gen Temizliği + kronometre + boş bırakma)',
      'Biyo-Defter’de arama, TYT/AYT filtresi, “Tüm 30 Epizodun ÖSYM Tuzakları” sınav öncesi özet sekmesi ve JSON kayıt geri yükleme',
      'Üst HUD’da canlı Müzik & SFX ses mikseri + kod bölünmüş (code-split) hızlı GitHub Pages paketi!',
    ],
  },
  {
    version: '0.5.0',
    title: 'AYT 12. Sınıf + Büyük Final & Plot Twist 2 (30/30 Epizot)',
    highlights: [
      '8/8 Mini-Oyun Motoru (EvolutionSandbox) + EP 22–30 + Adaptif OMEGA MİKRO-BOT Final Boss’u!',
    ],
  },
  {
    version: '0.4.0',
    title: 'AYT 11. Sınıf (EP 13–21) — 8 İnsan Fizyolojisi Boss’u',
    highlights: [
      'PulseRhythmEngine, Kaptan Lökosit, 8 sistem boss’u ve Komünite/Popülasyon Ekolojisi',
    ],
  },
  {
    version: '0.3.0',
    title: 'TYT Biyoloji %100 Tamam (EP 08–12) & Plot Twist 1',
    highlights: [
      'BioTimeline, EcoNetwork, Sarı Düzgün Abi, Plastik İmparator & Dr. Karbon-Sıfır ifşası',
    ],
  },
];
