export const APP_VERSION = '0.5.0';
export const APP_CODENAME = '30/30 Epizot Tam Oyun + PLOT TWIST 2 (OMEGA MİKRO-BOT)!';

export interface ReleaseNote {
  version: string;
  title: string;
  highlights: string[];
}

export const RELEASE_NOTES: ReleaseNote[] = [
  {
    version: '0.5.0',
    title: 'AYT 12. Sınıf + BÜYÜK FİNAL & PLOT TWIST 2 (30/30 Epizot Tamamlandı!)',
    highlights: [
      'TÜM YKS BİYOLOJİ MÜFREDATI %100 OYNANABİLİR! (12 TYT + 18 AYT = 30 Epizot, 12 Ünite, 92+ ÖSYM Sorusu)',
      '8. ve son mini-oyun motoru: EvolutionSandboxEngine (Nesiller boyu Doğal Seçilim & Antibiyotik Direnci simülatörü)',
      'EP 22–30 eklendi: Genden Proteine, Enerji Dönüşümleri, Bitki Biyolojisi, Canlılar ve Çevre + Kloro-Çiçek',
      '🤯 PLOT TWIST 2: MİKRO-BOT ihaneti ve oyuncunun kendi Zayıf Gen Havuzundan dinamik evrimleşen ADAPTİF OMEGA MİKRO-BOT Final Boss’u!',
    ],
  },
  {
    version: '0.4.0',
    title: 'AYT 11. Sınıf %100 Tamamlandı (EP 13–21) + PulseRhythm Motoru',
    highlights: [
      '8 İnsan Fizyolojisi Sistem Boss’u, Kaptan Lökosit, Komünite & Popülasyon Ekolojisi!',
    ],
  },
  {
    version: '0.3.0',
    title: '10. Sınıf TYT Tamamlandı (EP 08–12) + Sezon 1 Finali & Plot Twist 1',
    highlights: [
      'SEZON 1 (TYT BİYOLOJİ) %100 TAMAMLANDI + Sarı Düzgün Abi + Plot Twist 1!',
    ],
  },
];
