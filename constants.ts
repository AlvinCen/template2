import { Product, ProductCategory, TimelineEvent, BrandStrategy } from './types';
import { ShoppingBag, Star, Wrench, ShieldCheck } from 'lucide-react';

export const COMPANY_INFO = {
  name: "CV LAQUILA INDONESIA",
  tagline: "SiPaling Kandang — Mengerti Kebutuhan Hewan Anda",
  ceo: "Imam Alfarisyi Indradi, S.ST.",
  shopeeUrl: "https://shopee.co.id/laquilastore1",
  whatsappUrl: "https://wa.me/6281234567890", // Placeholder format, would need real number
  location: "Indonesia", // General location from context
  socials: {
    facebook: "#",
    instagram: "#",
    youtube: "#"
  }
};

// Menggunakan placehold.co agar gambar pasti muncul (karena file lokal tidak tersedia di environment ini)
// Jika Anda sudah upload gambar ke folder /public/assets/, ganti URL kembali ke '/assets/nama-file.jpg'
export const PRODUCTS: Product[] = [
  {
    id: 'ayam-fullset-tiered',
    name: 'Kandang Ayam Fullset 3 Tingkat',
    category: ProductCategory.AYAM,
    description: 'Sistem kandang modern 3 tingkat kapasitas besar. Hemat tempat dan efisien. Dilengkapi pipa air, nipple drinker otomatis, dan talang pakan PVC.',
    features: ['Desain 3 Tingkat', 'Nipple Otomatis', 'Talang Pakan PVC', 'Rangka Kokoh'],
    imageUrl: 'https://placehold.co/600x600/f97316/ffffff?text=Kandang+Fullset+3+Tingkat+(Upload+Gambar)',
    shopeeUrl: COMPANY_INFO.shopeeUrl,
    priceRange: 'Hubungi Kami'
  },
  {
    id: 'ayam-baterai-6',
    name: 'Baterai Ayam 6 Pintu',
    category: ProductCategory.AYAM,
    description: 'Modul kandang baterai 6 pintu. Solusi praktis untuk pengembangan populasi bertahap atau penggantian modul.',
    features: ['6 Pintu Terpisah', 'Termasuk Nipple Drinker', 'Tempat Pakan PVC', 'Mudah Dirakit'],
    imageUrl: 'https://placehold.co/600x400/334155/ffffff?text=Baterai+6+Pintu+(Upload+Gambar)',
    shopeeUrl: COMPANY_INFO.shopeeUrl,
  },
  {
    id: 'ayam-baterai-4',
    name: 'Baterai Ayam 4 Pintu',
    category: ProductCategory.AYAM,
    description: 'Kandang baterai modern 4 pintu. Desain segmented yang kokoh dan praktis, cocok untuk skala rumahan atau hobi.',
    features: ['Material Galvanis Anti Karat', 'Finishing Powder Coating', 'Isi 4 Pintu', 'Sistem Knock-down'],
    imageUrl: 'https://placehold.co/600x400/334155/ffffff?text=Baterai+4+Pintu+(Upload+Gambar)',
    shopeeUrl: COMPANY_INFO.shopeeUrl,
    priceRange: 'Rp 1XX.000'
  },
  {
    id: 'kelinci-galvanis',
    name: 'Kandang Kelinci Modern Galvanis',
    category: ProductCategory.KELINCI,
    description: 'Rumah nyaman untuk kelinci kesayangan. Lantai aman untuk kaki kelinci dengan tray kotoran yang mudah dibersihkan.',
    features: ['Jarak jeruji aman', 'Tray kotoran slide-out', 'Pintu akses lebar', 'Anti Karat'],
    imageUrl: 'https://placehold.co/600x400/f97316/ffffff?text=Kandang+Kelinci+(Upload+Gambar)',
    shopeeUrl: COMPANY_INFO.shopeeUrl,
  },
  {
    id: 'puyuh-50-60',
    name: 'Kandang Puyuh Kapasitas 50-60 Ekor',
    category: ProductCategory.PUYUH,
    description: 'Optimalkan produksi telur puyuh Anda dengan kandang bertingkat high-density.',
    features: ['Alas kotoran mudah dibersihkan', 'Sirkulasi udara optimal', 'Kawat tebal galvanis', 'Desain Bertingkat'],
    imageUrl: 'https://placehold.co/600x400/334155/ffffff?text=Kandang+Puyuh+(Upload+Gambar)',
    shopeeUrl: COMPANY_INFO.shopeeUrl,
  },
  {
    id: 'mini-aviary',
    name: 'Mini Aviary & Kandang Umbar',
    category: ProductCategory.BURUNG,
    description: 'Space luas untuk burung atau sugar glider beraktivitas.',
    features: ['Estetik untuk indoor/outdoor', 'Kuat & Kokoh', 'Mudah dipindah', 'Customizable'],
    imageUrl: 'https://placehold.co/600x400/f97316/ffffff?text=Mini+Aviary+(Upload+Gambar)',
    shopeeUrl: COMPANY_INFO.shopeeUrl,
  }
];

export const HISTORY: TimelineEvent[] = [
  {
    year: '2010',
    title: 'Awal Mula',
    description: 'Memulai usaha di bidang budidaya burung puyuh.'
  },
  {
    year: '2014',
    title: 'Integrasi',
    description: 'Mengembangkan sistem peternakan terintegrasi dari hulu ke hilir.'
  },
  {
    year: '2020',
    title: 'Tantangan Pandemi',
    description: 'Usaha terdampak pandemi, mendorong evaluasi dan pivot strategi bisnis.'
  },
  {
    year: '2021',
    title: 'Rebranding & Fabrikasi',
    description: 'Lahirnya CV LAQUILA INDONESIA. Fokus pada fabrikasi kandang hewan (Workshop) dan pemasaran digital.'
  }
];

export const STRATEGIES: BrandStrategy[] = [
  {
    name: 'LAQUILA STORE',
    role: 'Industrial & Custom',
    description: 'Fokus pada kebutuhan industri, grosir, dan spesifikasi khusus (custom) sesuai permintaan klien besar.'
  },
  {
    name: 'GALVA PROJECT',
    role: 'Proven Standard',
    description: 'Menyediakan produk dengan spesifikasi umum yang sudah teruji kualitas dan fungsionalitasnya di pasar.'
  },
  {
    name: 'KAWANI ID',
    role: 'Budget Friendly',
    description: 'Lini produk dengan harga yang lebih kompetitif tanpa mengorbankan fungsi dasar.'
  }
];

export const MARKETPLACES = [
  { name: 'Tokopedia', url: '#', style: { color: '#42b549', bg: '#ecfccb' } },
  { name: 'Shopee', url: COMPANY_INFO.shopeeUrl, style: { color: '#ee4d2d', bg: '#ffedd5' } },
  { name: 'Blibli', url: '#', style: { color: '#0095da', bg: '#dbeafe' } },
  { name: 'Lazada', url: '#', style: { color: '#0f146d', bg: '#e0e7ff' } },
  { name: 'LKPP eCatalogue', url: '#', style: { color: '#e31e2d', bg: '#fee2e2' } },
  { name: 'SIPLah', url: '#', style: { color: '#00509d', bg: '#e0f2fe' } },
];

export const FEATURES = [
  {
    icon: Wrench,
    title: "Mudah Dirakit",
    desc: "Sistem knock-down dengan panduan video tutorial yang jelas."
  },
  {
    icon: ShieldCheck,
    title: "Material Premium",
    desc: "Menggunakan kawat Galvanis anti karat dengan finishing Powder Coating."
  },
  {
    icon: ShoppingBag,
    title: "Banyak Pilihan",
    desc: "Tersedia berbagai ukuran untuk Ayam, Puyuh, Kelinci, hingga Burung."
  },
  {
    icon: Star,
    title: "Terpercaya",
    desc: "Telah melayani ribuan peternak di seluruh Indonesia melalui berbagai marketplace."
  }
];