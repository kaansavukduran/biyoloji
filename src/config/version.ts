export const APP_VERSION = '0.4.0';
export const APP_CODENAME = 'AYT 11. Sınıf Tamam — 8 Sistem Boss’u & Biyo-Dalış!';

export interface ReleaseNote {
  version: string;
  title: string;
  highlights: string[];
}

export const RELEASE_NOTES: ReleaseNote[] = [
  {
    version: '0.4.0',
    title: 'AYT 11. Sınıf %100 Tamamlandı (EP 13–21) + PulseRhythm Motoru',
    highlights: [
      'İnsan Fizyolojisi’nin tamamı (8 Sistem + 8 Sistem Boss’u: Sinir, Endokrin/Duyu, Kas/İskelet, Sindirim, Dolaşım/Bağışıklık, Solunum, Üriner, Üreme) + Komünite & Popülasyon Ekolojisi!',
      'Yeni 60 FPS Zamanlama Motoru: PulseRhythmEngine (Aksiyon Potansiyeli, Huxley Sarkomer, Soluk Alıp Verme)',
      '9 yeni interaktif organ & fizyoloji Dojo deneyi (Canlı Huxley Sarkomer sürgüsü, Starling grafiği, Nefron haritası, 28 günlük Menstrual döngü)',
      'Yeni Dost Kaptan Lökosit ekibe katıldı + AYT Deneme Arenası aktif!',
    ],
  },
  {
    version: '0.3.0',
    title: '10. Sınıf TYT Tamamlandı (EP 08–12) + Sezon 1 Finali & Plot Twist 1',
    highlights: [
      'SEZON 1 (TYT BİYOLOJİ) %100 TAMAMLANDI + Sarı Düzgün Abi + Plot Twist 1!',
    ],
  },
  {
    version: '0.2.0',
    title: 'Tüm 9. Sınıf TYT Biyoloji (EP 04–07) + Akış Laboratuvar Motoru',
    highlights: [
      'BioFlowActionEngine + EP 04–07 + Ribo & Zom + Kral Virüs-X',
    ],
  },
];
