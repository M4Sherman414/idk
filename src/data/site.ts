// Oyun sitesi sabit bilgileri, menü bağlantıları ve rehber verileri.

const BASE_PATH = import.meta.env.BASE_URL.replace(/\/+$/, '');

export function withBase(path: string): string {
  if (/^(?:[a-z]+:)?\/\//i.test(path) || path.startsWith('#')) {
    return path;
  }
  const normalized = path.startsWith('/') ? path : `/${path}`;
  if (BASE_PATH && (normalized === BASE_PATH || normalized.startsWith(`${BASE_PATH}/`))) {
    return normalized;
  }
  if (normalized === '/') {
    return BASE_PATH ? `${BASE_PATH}/` : '/';
  }
  return `${BASE_PATH}${normalized}`;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface EnemySpec {
  code: string;
  name: string;
  role: string;
  hp: string;
  points: string;
  description: string;
}

export interface ControlSpec {
  keys: string;
  action: string;
  detail: string;
}

export const SITE = {
  name: 'YÖRÜNGE-09',
  tagline: 'Vektörel Yörünge Savunma ve Refleks Arenası',
  description:
    'YÖRÜNGE-09; 60 FPS tarayıcı tabanlı, yüksek tempolu yörünge önleme ve hayatta kalma oyunu. Kurulum gerektirmez, doğrudan tarayıcıda oynanır.',
  version: 'v1.0',
  copyrightYear: 2026,
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: 'Ana Sayfa', href: '/' },
  { label: 'Arena', href: '/oyna/' },
  { label: 'Rehber & Skorlar', href: '/rehber/' },
];

export const HIGHLIGHTS = [
  { value: '60 FPS', label: 'Akıcı Canvas Fizik Motoru' },
  { value: '4 Sınıf', label: 'Düşman ve Komuta Gemisi' },
  { value: 'x8 Kombo', label: 'Aşırı Yükleme (Overdrive) Sistemi' },
  { value: 'Web Audio', label: 'Sıfır Gecikmeli Sentetik Ses' },
];

export const CONTROLS: ControlSpec[] = [
  {
    keys: 'W A S D / Yön Tuşları',
    action: 'İtki ve Manevra',
    detail: 'Önleyici aracı yörüngede 360° serbest hareket ettirir.',
  },
  {
    keys: 'Fare / Sol Tık',
    action: 'Nişan Al ve Ateş Et',
    detail: 'İmlece kilitlenir; basılı tutarak sürekli plazma atışı yapar.',
  },
  {
    keys: 'Space / Shift / Sağ Tık',
    action: 'Hiper Sıçrama (Dash)',
    detail: 'Kısa süreli dokunulmazlık ile mermilerin içinden geçer ve şok dalgası bırakır.',
  },
  {
    keys: 'E Tuşu',
    action: 'Aşırı Yükleme (Overdrive)',
    detail: 'Enerji %100 olduğunda üçlü plazma atışı ve zaman yavaşlatma açar.',
  },
  {
    keys: 'P / Esc',
    action: 'Duraklat',
    detail: 'Savaşı dondurur, ses ve otomatik ateş seçeneklerini gösterir.',
  },
];

export const ENEMIES: EnemySpec[] = [
  {
    code: 'DRF-01',
    name: 'Kaya Parçası',
    role: 'Yörünge Enkazı',
    hp: '25 HP',
    points: '100 Puan',
    description: 'Büyük kütleler vurulduğunda iki küçük parçaya bölünür. Alan kontrolü için erken temizlenmelidir.',
  },
  {
    code: 'SKR-02',
    name: 'Takipçi Drone',
    role: 'Hızlı Avcı',
    hp: '20 HP',
    points: '150 Puan',
    description: 'Doğrudan aracınıza kilitlenir. Sürü halinde gelir; hiper sıçrama ile yönünü şaşırtabilirsiniz.',
  },
  {
    code: 'STR-03',
    name: 'Atıcı Kule',
    role: 'Uzun Menzil',
    hp: '45 HP',
    points: '250 Puan',
    description: 'Orta mesafede yörüngeye oturur ve yüksek hızlı amber plazma mermileri fırlatır.',
  },
  {
    code: 'CMD-09',
    name: 'Komuta Gemisi',
    role: 'Her 5. Dalga',
    hp: '280+ HP',
    points: '1.500 Puan',
    description: 'Dairesel mermi salvosu ve drone takviyesi çağırır. Düşürdüğü çekirdekler kalkanınızı onarır.',
  },
];
