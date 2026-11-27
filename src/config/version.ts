export const APP_VERSION = '0.3.0';
export const APP_CODENAME = 'TYT Biyoloji %100 Tamam + PLOT TWIST 1!';

export interface ReleaseNote {
  version: string;
  title: string;
  highlights: string[];
}

export const RELEASE_NOTES: ReleaseNote[] = [
  {
    version: '0.3.0',
    title: '10. Sınıf TYT Tamamlandı (EP 08–12) + Sezon 1 Finali & Plot Twist 1',
    highlights: [
      'SEZON 1 (TYT BİYOLOJİ) %100 TAMAMLANDI! (12 Epizot, 6 Ünite, 38+ ÖSYM sorusu)',
      '2 yeni mini-oyun motoru: BioTimelineEngine (Mitoz/Mayoz sıralayıcı) ve EcoNetworkEngine (Döngü boru hattı tamiri)',
      'Canlı Kan Çökelme Labı, Punnett Karesi, Soyağacı Dedektifi, Enerji Piramidi & Azot Döngüsü interaktif deneyleri',
      'Yeni Dost Sarı Düzgün Abi + Plastik İmparator Final Boss + PLOT TWIST 1: Kantinci Selim Abi = Dr. Karbon-Sıfır!',
    ],
  },
  {
    version: '0.2.0',
    title: 'Tüm 9. Sınıf TYT Biyoloji (EP 04–07) + Akış Laboratuvar Motoru',
    highlights: [
      'BioFlowActionEngine + EP 04–07 + Ribo & Zom + Gümrükçü Fosfolipit & Kral Virüs-X',
    ],
  },
  {
    version: '0.1.0',
    title: 'Çekirdek 2D Motor + TYT 9. Sınıf Ünite 1 (EP 01–03)',
    highlights: [
      'Neo-Bilim Çizgi Roman sanat sistemi, Web Audio motoru, EP 01–03 & Baron Denatüratör',
    ],
  },
];
