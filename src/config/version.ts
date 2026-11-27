export const APP_VERSION = '0.1.0';
export const APP_CODENAME = 'TYT Pilotu — Yaşam Bilimi & Baron Denatüratör';

export interface ReleaseNote {
  version: string;
  title: string;
  highlights: string[];
}

export const RELEASE_NOTES: ReleaseNote[] = [
  {
    version: '0.1.0',
    title: 'Çekirdek 2D Motor + TYT 9. Sınıf Ünite 1 (EP 01–03)',
    highlights: [
      'Neo-Bilim Çizgi Roman 2D sanat sistemi ve özel karakter portreleri',
      'Prosedürel Web Audio API 6-temalı müzik ve 16 absürd ses efekti motoru',
      'Epizot 01–03: Canlıların Ortak Özellikleri, Temel Bileşikler I-II & Baron Denatüratör Boss Savaşı',
      'İnteraktif Sensei Dojo deneyleri, 3 Laboratuvar Mini-Oyunu, ÖSYM Arenası ve Biyo-Defter',
    ],
  },
];
