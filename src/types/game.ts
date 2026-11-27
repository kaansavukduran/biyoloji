export type CharacterId =
  | 'student'
  | 'sensei'
  | 'mikrobot'
  | 'aylin_atp'
  | 'ribo_zom'
  | 'bezelye_abi'
  | 'kaptan_lokosit'
  | 'kloro_cicek'
  | 'dr_karbon'
  | 'omega_mikrobot'
  | 'teacher'
  | 'boss';

export type Emotion =
  | 'normal'
  | 'happy'
  | 'shocked'
  | 'angry'
  | 'smug'
  | 'sweat'
  | 'victory';

export type MusicTrack = 'title' | 'map' | 'dojo' | 'lab' | 'boss' | 'final_boss';

export type SfxName =
  | 'click'
  | 'talk'
  | 'correct'
  | 'wrong'
  | 'denature'
  | 'plazmoliz'
  | 'enzyme_lock'
  | 'gong'
  | 'atp_overdrive'
  | 'hit_boss'
  | 'hit_player'
  | 'star'
  | 'unlock'
  | 'plot_twist'
  | 'victory'
  | 'mikrobot_beep';

export interface DialogueLine {
  speaker: CharacterId;
  speakerName?: string;
  emotion?: Emotion;
  text: string;
  sfx?: SfxName;
  bossArtId?: string;
  isPlotTwistBeat?: boolean;
}

export interface DojoCard {
  id: string;
  title: string;
  senseiQuote: string;
  conceptSummary: string;
  osymTrap?: string;
  diagramId: string;
  interactivePrompt: string;
}

// --- 8 MINI-GAME ENGINE CONFIGS ---

export interface DetectiveCase {
  id: string;
  subjectName: string;
  visualEmoji: string;
  clueText: string;
  clues: string[];
  question: string;
  options: string[];
  correctIndex: number;
  feedbackCorrect: string;
  feedbackWrong: string;
  conceptTag: string;
}

export interface MicroscopeDetectiveConfig {
  engine: 'microscope_detective';
  title: string;
  instruction: string;
  mode?: 'scanner' | 'cell' | 'blood' | 'pedigree' | 'taxonomy';
  cases: DetectiveCase[];
}

export interface RecipeItem {
  id: string;
  label: string;
  tag: string;
  color: string;
}

export interface MoleculeOrder {
  id: string;
  customerLine: string;
  targetName: string;
  requiredIds: string[];
  byproductText: string;
  explanation: string;
  conceptTag: string;
}

export interface MoleculeChefConfig {
  engine: 'molecule_chef';
  title: string;
  instruction: string;
  pantry: RecipeItem[];
  orders: MoleculeOrder[];
}

export interface MixerSliderDef {
  id: string;
  label: string;
  unit: string;
  min: number;
  max: number;
  step: number;
  initial: number;
  targetMin: number;
  targetMax: number;
}

export interface MixerStage {
  id: string;
  title: string;
  scenario: string;
  graphType: 'bell' | 'plateau' | 'osmosis' | 'hormone' | 'light' | 'stoma';
  sliders: MixerSliderDef[];
  successText: string;
  hintText: string;
  conceptTag: string;
}

export interface HomeostasisMixerConfig {
  engine: 'homeostasis_mixer';
  title: string;
  instruction: string;
  stages: MixerStage[];
}

export interface FlowLane {
  id: string;
  label: string;
  sublabel: string;
  color: string;
}

export interface FlowItem {
  id: string;
  label: string;
  badge: string;
  correctLaneId: string;
  explanation: string;
  conceptTag: string;
}

export interface BioFlowActionConfig {
  engine: 'bio_flow_action';
  title: string;
  instruction: string;
  themeLabel: string;
  lanes: FlowLane[];
  items: FlowItem[];
}

export interface TimelineStep {
  id: string;
  label: string;
  detail: string;
  badge: string;
}

export interface BioTimelineConfig {
  engine: 'bio_timeline';
  title: string;
  instruction: string;
  rounds: {
    id: string;
    prompt: string;
    steps: TimelineStep[];
    explanation: string;
    conceptTag: string;
  }[];
}

export interface PulseRound {
  id: string;
  prompt: string;
  targetZoneLabel: string;
  speed: number;
  questionOnHit: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  conceptTag: string;
}

export interface PulseRhythmConfig {
  engine: 'pulse_rhythm';
  title: string;
  instruction: string;
  visualTheme: 'axon' | 'sarcomere' | 'lungs' | 'flower';
  rounds: PulseRound[];
}

export interface EcoNodeTask {
  id: string;
  slotLabel: string;
  clue: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  conceptTag: string;
}

export interface EcoNetworkConfig {
  engine: 'eco_network';
  title: string;
  instruction: string;
  networkTitle: string;
  tasks: EcoNodeTask[];
}

export interface EvolutionScenario {
  id: string;
  title: string;
  environmentDesc: string;
  initialPop: { label: string; color: string; count: number; survives: boolean }[];
  actionPrompt: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  conceptTag: string;
}

export interface EvolutionSandboxConfig {
  engine: 'evolution_sandbox';
  title: string;
  instruction: string;
  scenarios: EvolutionScenario[];
}

export type MiniGameConfig =
  | MicroscopeDetectiveConfig
  | MoleculeChefConfig
  | HomeostasisMixerConfig
  | BioFlowActionConfig
  | BioTimelineConfig
  | PulseRhythmConfig
  | EcoNetworkConfig
  | EvolutionSandboxConfig;

// --- BOSS & OSYM CONFIGS ---

export type BossVisualEffect =
  | 'heat'
  | 'acid'
  | 'salt'
  | 'virus'
  | 'clone'
  | 'gene'
  | 'toxin'
  | 'shock'
  | 'hormone'
  | 'muscle'
  | 'digest'
  | 'clot'
  | 'smoke'
  | 'filter'
  | 'cycle'
  | 'codon'
  | 'dark'
  | 'drought'
  | 'mutate'
  | 'omega';

export interface BossAttack {
  id: string;
  attackName: string;
  bossLine: string;
  visualEffect: BossVisualEffect;
  question: string;
  options: string[];
  correctIndex: number;
  conceptTag: string;
  senseiCorrection: string;
  counterLine: string;
}

export interface BossConfig {
  id: string;
  name: string;
  title: string;
  artId: string;
  accentColor: string;
  maxHp: number;
  introQuote: string;
  defeatQuote: string;
  isUnitBoss: boolean;
  isAdaptiveFinal?: boolean;
  allyHelp?: {
    allyId: CharacterId;
    name: string;
    bonusText: string;
  };
  attacks: BossAttack[];
}

export interface OsymQuestion {
  id: string;
  conceptTag: string;
  topicLabel: string;
  difficulty: 'temel' | 'orta' | 'osym';
  stem: string;
  statements?: string[];
  questionEnd?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface NotebookEntry {
  goldenRules: string[];
  osymTraps: string[];
  keyTerms: { term: string; def: string }[];
  diagramId: string;
}

export interface EpisodeData {
  id: number;
  code: string;
  season: 'TYT' | 'AYT';
  grade: 9 | 10 | 11 | 12;
  unitNumber: number;
  unitTitle: string;
  curriculumTitle: string;
  absurdTitle: string;
  shortHook: string;
  mapCoords: { x: number; y: number; zone: string };
  allyUnlocked?: CharacterId;
  isPlotTwist?: 1 | 2;
  storyIntro: DialogueLine[];
  dojoCards: DojoCard[];
  miniGame: MiniGameConfig;
  boss: BossConfig;
  osymQuestions: OsymQuestion[];
  storyOutro: DialogueLine[];
  notebookEntry: NotebookEntry;
}

export interface EpisodeProgress {
  stars: number;
  bestScore: number;
  completedAt: string;
}

export interface WeakGeneRecord {
  tag: string;
  label: string;
  misses: number;
  mastered: number;
  episodeId: number;
}

export interface ExamRecord {
  date: string;
  mode: 'TYT' | 'AYT' | 'FULL' | 'WEAK';
  correct: number;
  wrong: number;
  empty: number;
  net: number;
}

export interface SaveState {
  version: string;
  playerName: string;
  xp: number;
  completedEpisodes: Record<number, EpisodeProgress>;
  weakGenes: Record<string, WeakGeneRecord>;
  unlockedAllies: CharacterId[];
  unlockedAchievements: string[];
  freeExploreMode: boolean;
  soundEnabled: boolean;
  musicVolume: number;
  sfxVolume: number;
  examHistory: ExamRecord[];
}

export type ScreenRoute =
  | { name: 'title' }
  | { name: 'map'; season?: 'TYT' | 'AYT' }
  | { name: 'episode'; episodeId: number }
  | { name: 'notebook'; episodeId?: number }
  | { name: 'exam'; mode?: 'TYT' | 'AYT' | 'FULL' | 'WEAK' };
