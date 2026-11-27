import type { EpisodeData } from '../../types/game';
import { ep01 } from './ep01';
import { ep02 } from './ep02';
import { ep03 } from './ep03';
import { ep04 } from './ep04';
import { ep05 } from './ep05';
import { ep06 } from './ep06';
import { ep07 } from './ep07';
import { ep08 } from './ep08';
import { ep09 } from './ep09';
import { ep10 } from './ep10';
import { ep11 } from './ep11';
import { ep12 } from './ep12';
import { ep13, ep14, ep15, ep16, ep17 } from './ayt11_part1';
import { ep18, ep19, ep20, ep21 } from './ayt11_part2';
import { ep22, ep23, ep24, ep25, ep26 } from './ayt12_part1';
import { ep27, ep28, ep29, ep30 } from './ayt12_part2';

export const PLAYABLE_EPISODES: EpisodeData[] = [
  ep01, ep02, ep03, ep04, ep05, ep06, ep07, ep08, ep09, ep10, ep11, ep12,
  ep13, ep14, ep15, ep16, ep17, ep18, ep19, ep20, ep21,
  ep22, ep23, ep24, ep25, ep26, ep27, ep28, ep29, ep30,
];

export function getEpisodeById(id: number): EpisodeData | undefined {
  return PLAYABLE_EPISODES.find((e) => e.id === id);
}

export interface RoadmapSlot {
  id: number;
  code: string;
  season: 'TYT' | 'AYT';
  grade: 9 | 10 | 11 | 12;
  unitNumber: number;
  unitTitle: string;
  curriculumTitle: string;
  absurdTitle: string;
  bossName: string;
  isPlotTwist?: 1 | 2;
}

export const FULL_CURRICULUM_ROADMAP: RoadmapSlot[] = [
  { id: 1, code: 'EP 01', season: 'TYT', grade: 9, unitNumber: 1, unitTitle: 'Yaşam Bilimi Biyoloji', curriculumTitle: 'Canlıların Ortak Özellikleri', absurdTitle: 'Bu Tost Canlı mı?!', bossName: 'Grevci Taş Adam' },
  { id: 2, code: 'EP 02', season: 'TYT', grade: 9, unitNumber: 1, unitTitle: 'Yaşam Bilimi Biyoloji', curriculumTitle: 'İnorganikler, Karbonhidrat & Lipit', absurdTitle: 'Susuz Kalan Şef!', bossName: 'Hidroliz Korsanı' },
  { id: 3, code: 'EP 03', season: 'TYT', grade: 9, unitNumber: 1, unitTitle: 'Yaşam Bilimi Biyoloji', curriculumTitle: 'Protein, Enzim, Vitamin, DNA-RNA, ATP', absurdTitle: '70 Derecede Dram!', bossName: '💀 Baron Denatüratör' },
  { id: 4, code: 'EP 04', season: 'TYT', grade: 9, unitNumber: 2, unitTitle: 'Hücre', curriculumTitle: 'Hücre Teorisi, Prokaryot-Ökaryot & Organeller', absurdTitle: 'Hücre Şehrinde Grev!', bossName: 'İsyancı Lizozom' },
  { id: 5, code: 'EP 05', season: 'TYT', grade: 9, unitNumber: 2, unitTitle: 'Hücre', curriculumTitle: 'Hücre Zarından Madde Geçişleri', absurdTitle: 'Zar Gümrüğünde Kaos!', bossName: '💀 Gümrükçü Fosfolipit' },
  { id: 6, code: 'EP 06', season: 'TYT', grade: 9, unitNumber: 3, unitTitle: 'Canlılar Dünyası', curriculumTitle: 'Sınıflandırma, Bakteriler, Arkeler, Protista', absurdTitle: 'Akrabalık Krizi!', bossName: 'Sahte Akraba Yarasası' },
  { id: 7, code: 'EP 07', season: 'TYT', grade: 9, unitNumber: 3, unitTitle: 'Canlılar Dünyası', curriculumTitle: 'Mantarlar, Bitkiler, Hayvanlar & Virüsler', absurdTitle: 'Virüsün Kimlik Bunalımı!', bossName: '💀 Kral Virüs-X' },
  { id: 8, code: 'EP 08', season: 'TYT', grade: 10, unitNumber: 4, unitTitle: 'Hücre Bölünmeleri', curriculumTitle: 'Mitoz ve Eşeysiz Üreme', absurdTitle: 'Klonlanan Okul Kedisi!', bossName: 'Hiperaktif Klon Kedi' },
  { id: 9, code: 'EP 09', season: 'TYT', grade: 10, unitNumber: 4, unitTitle: 'Hücre Bölünmeleri', curriculumTitle: 'Mayoz ve Eşeyli Üreme', absurdTitle: 'Kromozom Dansı!', bossName: '💀 Kontrolsüz Mitotör' },
  { id: 10, code: 'EP 10', season: 'TYT', grade: 10, unitNumber: 5, unitTitle: 'Kalıtımın Genel İlkeleri', curriculumTitle: 'Mendel, Çaprazlamalar & Kan Grupları', absurdTitle: 'Bezelye Ruleti & Kan Labı!', bossName: 'Rh Uyuşmazlığı Hayaleti' },
  { id: 11, code: 'EP 11', season: 'TYT', grade: 10, unitNumber: 5, unitTitle: 'Kalıtımın Genel İlkeleri', curriculumTitle: 'Eşeye Bağlı Kalıtım & Soyağaçları', absurdTitle: 'Soyağacı Dedektifleri!', bossName: '💀 Dük Soyağacı' },
  { id: 12, code: 'EP 12', season: 'TYT', grade: 10, unitNumber: 6, unitTitle: 'Ekosistem Ekolojisi & Çevre', curriculumTitle: 'Ekosistem, Madde Döngüleri & Çevre', absurdTitle: 'Yeşil Jöle Gölü & Büyük İfşa!', bossName: '🔥 Plastik İmparator', isPlotTwist: 1 },
  { id: 13, code: 'EP 13', season: 'AYT', grade: 11, unitNumber: 7, unitTitle: 'İnsan Fizyolojisi', curriculumTitle: 'Sinir Sistemi', absurdTitle: 'Nöronlar Grevde!', bossName: '⚡ Sinir-Hackör Nöron' },
  { id: 14, code: 'EP 14', season: 'AYT', grade: 11, unitNumber: 7, unitTitle: 'İnsan Fizyolojisi', curriculumTitle: 'Endokrin Sistem & Duyu Organları', absurdTitle: 'Hormon DJ’i Çıldırdı!', bossName: '🎛️ Hormon DJ’i Hipofiz' },
  { id: 15, code: 'EP 15', season: 'AYT', grade: 11, unitNumber: 7, unitTitle: 'İnsan Fizyolojisi', curriculumTitle: 'Destek ve Hareket Sistemi', absurdTitle: 'Sarkomerler Kilitlendi!', bossName: '🦴 Sarkomer Golemi' },
  { id: 16, code: 'EP 16', season: 'AYT', grade: 11, unitNumber: 7, unitTitle: 'İnsan Fizyolojisi', curriculumTitle: 'Sindirim Sistemi & Yardımcı Organlar', absurdTitle: 'Mide Asidi Taştı!', bossName: '🍳 Mide Asidi Şefi' },
  { id: 17, code: 'EP 17', season: 'AYT', grade: 11, unitNumber: 7, unitTitle: 'İnsan Fizyolojisi', curriculumTitle: 'Dolaşım Sistemleri & Bağışıklık', absurdTitle: 'Kalp Ritmi & Antikor Savaşı!', bossName: '❤️‍🔥 Kolesterol Ejderhası' },
  { id: 18, code: 'EP 18', season: 'AYT', grade: 11, unitNumber: 7, unitTitle: 'İnsan Fizyolojisi', curriculumTitle: 'Solunum Sistemi', absurdTitle: 'Nefes Alamıyoruz!', bossName: '💨 Karbonmonoksit Hayaleti' },
  { id: 19, code: 'EP 19', season: 'AYT', grade: 11, unitNumber: 7, unitTitle: 'İnsan Fizyolojisi', curriculumTitle: 'Üriner Sistem', absurdTitle: 'Böbrekte Glikoz Kaçağı!', bossName: '💧 Nefron Tıkaççısı' },
  { id: 20, code: 'EP 20', season: 'AYT', grade: 11, unitNumber: 7, unitTitle: 'İnsan Fizyolojisi', curriculumTitle: 'Üreme Sistemi & Embriyonik Gelişim', absurdTitle: '28 Günlük Zaman Çarkı!', bossName: '⏳ Menstrual Zaman Çarkı' },
  { id: 21, code: 'EP 21', season: 'AYT', grade: 11, unitNumber: 8, unitTitle: 'Komünite & Popülasyon Ekolojisi', curriculumTitle: 'Komünite ve Popülasyon Ekolojisi', absurdTitle: 'Biyomlar Çöküyor!', bossName: '💀 Süksesyon Patronu' },
  { id: 22, code: 'EP 22', season: 'AYT', grade: 12, unitNumber: 9, unitTitle: 'Genden Proteine', curriculumTitle: 'Nükleik Asitlerin Keşfi & DNA Replikasyonu', absurdTitle: 'DNA Fermuarı Patladı!', bossName: 'Hatalı Baz Eşleyici' },
  { id: 23, code: 'EP 23', season: 'AYT', grade: 12, unitNumber: 9, unitTitle: 'Genden Proteine', curriculumTitle: 'Genetik Şifre, Protein Sentezi & Biyoteknoloji', absurdTitle: 'Ribozom Montaj Hattı!', bossName: '💀 Kod Bozucu Mutajen' },
  { id: 24, code: 'EP 24', season: 'AYT', grade: 12, unitNumber: 10, unitTitle: 'Canlılarda Enerji Dönüşümleri', curriculumTitle: 'Canlılık, Enerji, Fotosentez & Kemosentez', absurdTitle: 'Güneşi Geri Yak!', bossName: 'Yeşil Işık Sabotajcısı' },
  { id: 25, code: 'EP 25', season: 'AYT', grade: 12, unitNumber: 10, unitTitle: 'Canlılarda Enerji Dönüşümleri', curriculumTitle: 'Hücresel Solunum ve Fermantasyon', absurdTitle: 'Oksijen Kesildi, Fermantasyona Geç!', bossName: '💀 Karanlık Kloroplast' },
  { id: 26, code: 'EP 26', season: 'AYT', grade: 12, unitNumber: 11, unitTitle: 'Bitki Biyolojisi', curriculumTitle: 'Bitkilerin Yapısı, Hormonlar & Hareketler', absurdTitle: 'Botanik Kuklacısı!', bossName: 'Sismonasti Tuzağı' },
  { id: 27, code: 'EP 27', season: 'AYT', grade: 12, unitNumber: 11, unitTitle: 'Bitki Biyolojisi', curriculumTitle: 'Bitkilerde Madde Taşınması', absurdTitle: '100 Metre Yukarı Su Çek!', bossName: 'Tıkalı Ksilem Kurdu' },
  { id: 28, code: 'EP 28', season: 'AYT', grade: 12, unitNumber: 11, unitTitle: 'Bitki Biyolojisi', curriculumTitle: 'Bitkilerde Eşeyli Üreme', absurdTitle: 'Çift Döllenme Okçuluğu!', bossName: '💀 Kuru Kaktüs İmparatoru' },
  { id: 29, code: 'EP 29', season: 'AYT', grade: 12, unitNumber: 12, unitTitle: 'Canlılar ve Çevre', curriculumTitle: 'Varyasyon, Adaptasyon, Mutasyon & Seçilim', absurdTitle: 'Süper Bakteri İstilası!', bossName: 'Süper Bakteri Kolonisi' },
  { id: 30, code: 'EP 30', season: 'AYT', grade: 12, unitNumber: 12, unitTitle: 'Büyük Final', curriculumTitle: 'Karma YKS Ustalık Finali', absurdTitle: 'BÜYÜK FİNAL: OMEGA MİKRO-BOT!', bossName: '👑 OMEGA MİKRO-BOT', isPlotTwist: 2 },
];
