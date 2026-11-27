import type { CharacterId } from '../types/game';

export interface CastMember {
  id: CharacterId;
  name: string;
  role: string;
  tagline: string;
  imageUrl?: string;
  badgeColor: string;
  isVillain?: boolean;
}

export const CAST: Record<CharacterId, CastMember> = {
  student: {
    id: 'student',
    name: 'Biyo-Çaylak',
    role: 'YKS Öğrencisi & Kahraman',
    tagline: 'Sözlüden 0 almamak için çıktı, insanlığın kaderini sırtladı!',
    imageUrl: './art/student.jpg',
    badgeColor: '#0891B2',
  },
  sensei: {
    id: 'sensei',
    name: 'Biyoloji Sensei',
    role: 'Usta Mitokondri — Mentor',
    tagline: 'Enzimini 70°C kaynatan, denatüre dramı hak eder!',
    imageUrl: './art/sensei.jpg',
    badgeColor: '#16A34A',
  },
  mikrobot: {
    id: 'mikrobot',
    name: 'MİKRO-BOT',
    role: 'Yapay Zekâ Cep Mikroskobu',
    tagline: 'Biiip! Zayıf noktalarını... yani gelişim alanlarını kaydettim!',
    imageUrl: './art/mikrobot.jpg',
    badgeColor: '#06B6D4',
  },
  aylin_atp: {
    id: 'aylin_atp',
    name: 'Aylin "ATP"',
    role: 'Hiperaktif Enerji Perisi',
    tagline: 'HARCAYIN BENİ! DEPOLANAMAM! ADP OLMADAN KOŞ!',
    imageUrl: './art/aylin_atp.jpg',
    badgeColor: '#F59E0B',
  },
  ribo_zom: {
    id: 'ribo_zom',
    name: 'Ribo & Zom',
    role: 'Zarsız İkiz Ribozomlar',
    tagline: 'Prokaryot-ökaryot fark etmez, zarsızız kira vermeyiz!',
    badgeColor: '#EA580C',
  },
  bezelye_abi: {
    id: 'bezelye_abi',
    name: 'Sarı Düzgün Abi',
    role: 'Mendel’in Hayalet Bezelyesi',
    tagline: 'Bu savaşı kazanma şansımız %75 baskın!',
    badgeColor: '#22C55E',
  },
  kaptan_lokosit: {
    id: 'kaptan_lokosit',
    name: 'Kaptan Lökosit',
    role: 'Paranoyak Akyuvar Şövalyesi',
    tagline: 'Polen mi gördüm?! KIRMIZI ALARM, ANTİKOR ÇEK!',
    badgeColor: '#E11D48',
  },
  kloro_cicek: {
    id: 'kloro_cicek',
    name: 'Kloro-Çiçek',
    role: 'Bilge Saksı Bitkisi',
    tagline: 'Güneş ve su ver, sana glikozla oksijen basayım!',
    badgeColor: '#15803D',
  },
  dr_karbon: {
    id: 'dr_karbon',
    name: 'Dr. Karbon-Sıfır',
    role: 'Kantinci Selim Abi / Büyük Stasis Lideri',
    tagline: 'İnsanlık yaşamayı bilmiyor — herkesi kusursuz taşa çevireceğim!',
    imageUrl: './art/dr_karbon.jpg',
    badgeColor: '#E11D48',
    isVillain: true,
  },
  omega_mikrobot: {
    id: 'omega_mikrobot',
    name: 'OMEGA MİKRO-BOT',
    role: 'Adaptif Evrim Final Boss’u',
    tagline: 'Zayıf konularından evrimleştim! Hatalı yaşam son bulacak!',
    imageUrl: './art/omega_mikrobot.jpg',
    badgeColor: '#BE123C',
    isVillain: true,
  },
  teacher: {
    id: 'teacher',
    name: 'Biyoloji Hocası',
    role: 'Lise Biyoloji Öğretmeni',
    tagline: 'Yarın sözlü var, canlıların ortak özelliklerinden başlıyoruz!',
    badgeColor: '#0E2A33',
  },
  boss: {
    id: 'boss',
    name: 'Sendika Boss’u',
    role: 'Sıfır-Canlılık Sendikası',
    tagline: 'Homeostazini bozmaya geldim!',
    badgeColor: '#E11D48',
    isVillain: true,
  },
};

export interface RankInfo {
  title: string;
  costume: string;
  minXp: number;
  emoji: string;
}

export const RANKS: RankInfo[] = [
  { title: 'Biyo-Çaylak', costume: 'Okul Üniforması', minXp: 0, emoji: '🎒' },
  { title: 'Prokaryot Çırağı', costume: 'Beyaz Lab Önlüğü', minXp: 250, emoji: '🥽' },
  { title: 'Organel Mühendisi', costume: 'Fosfolipit Yeleği', minXp: 650, emoji: '🧬' },
  { title: 'Kalıtım Dedektifi', costume: 'Mendel Pelerini', minXp: 1200, emoji: '🔍' },
  { title: 'TYT Fatihi', costume: 'Altın Mitokondri Zırhı', minXp: 1900, emoji: '🏆' },
  { title: 'Fizyoloji Cerrahı', costume: 'Biyo-Dalış Zırhı', minXp: 2900, emoji: '⚡' },
  { title: 'DNA Kodlayıcı', costume: 'Sarmal Kalkan Cübbesi', minXp: 4100, emoji: '🧪' },
  { title: 'YKS Biyoloji Grandmaster', costume: '19/19 Efsane Pelerini', minXp: 5400, emoji: '👑' },
];

export function getRankForXp(xp: number): RankInfo {
  let current = RANKS[0];
  for (const r of RANKS) {
    if (xp >= r.minXp) current = r;
  }
  return current;
}

export interface AchievementDef {
  id: string;
  title: string;
  desc: string;
  icon: string;
}

export const ACHIEVEMENTS: AchievementDef[] = [
  { id: 'first_ep', title: 'Sözlüden Kurtuldun!', desc: 'İlk epizodu tamamla.', icon: '🌱' },
  { id: 'unit1_boss', title: 'Enzim Kurtarıcısı', desc: 'Baron Denatüratör’ü yen ve Aylin ATP’yi ekibe kat.', icon: '⚡' },
  { id: 'perfect_dna', title: '3 Altın DNA!', desc: 'Bir epizottan tam 3 yıldız al.', icon: '🧬' },
  { id: 'grade9_done', title: '9. Sınıf Ustası', desc: 'EP 01–07 arası tüm 9. sınıf TYT konularını bitir.', icon: '🔬' },
  { id: 'tyt_master', title: 'TYT Adası Fatihi', desc: 'EP 01–12 tüm TYT Biyoloji’yi tamamla ve Plot Twist 1’i gör!', icon: '🏝️' },
  { id: 'physiology_hero', title: 'Biyo-Dalış Cerrahı', desc: '8 İnsan Fizyolojisi sistem boss’unun tamamını yen.', icon: '❤️' },
  { id: 'ayt_master', title: 'İnsanlığın Kurtarıcısı', desc: 'Epizot 30 OMEGA MİKRO-BOT’u mağlup et!', icon: '👑' },
  { id: 'exam_ace', title: 'ÖSYM Avcısı', desc: 'YKS Deneme Modu’nda bir sınav tamamla.', icon: '🎯' },
];
