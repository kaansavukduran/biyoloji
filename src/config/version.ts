export const APP_VERSION = '0.2.0';
export const APP_CODENAME = '9. Sınıf TYT Tamamlandı — Hücre & Kral Virüs-X';

export interface ReleaseNote {
  version: string;
  title: string;
  highlights: string[];
}

export const RELEASE_NOTES: ReleaseNote[] = [
  {
    version: '0.2.0',
    title: 'Tüm 9. Sınıf TYT Biyoloji (EP 04–07) + Akış Laboratuvar Motoru',
    highlights: [
      'Yeni Akış Mini-Oyunu (BioFlowActionEngine): Zar Gümrüğünde canlı molekül trafiği!',
      'EP 04–07 eklendi: Hücre, Organeller, Madde Geçişleri, Sınıflandırma, 6 Âlem ve Virüsler',
      'Yeni Dost Ribo & Zom + 4 yeni 2D çizgi-roman Boss (İsyancı Lizozom, Gümrükçü Fosfolipit, Sahte Yarasa, Kral Virüs-X)',
      '8 yeni interaktif Sensei Dojo deneyi (Osmoz/Hemoliz simülatörü, Hücre Şehri, Virüs-Antibiyotik testi)',
    ],
  },
  {
    version: '0.1.0',
    title: 'Çekirdek 2D Motor + TYT 9. Sınıf Ünite 1 (EP 01–03)',
    highlights: [
      'Neo-Bilim Çizgi Roman 2D sanat sistemi, özel portreler ve prosedürel Web Audio motoru',
      'EP 01–03: Canlıların Ortak Özellikleri, Temel Bileşikler & Baron Denatüratör',
    ],
  },
];
