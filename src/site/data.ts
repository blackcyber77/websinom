export const shop = {
  name: 'Ruang Senja',
  address: 'Jl. Contoh No. 24, Cilandak, Jakarta Selatan',
  hours: 'Setiap hari · 08.00–22.00 WIB',
  phone: '+62 812 3456 7890',
  whatsapp: '6281234567890',
  map: 'https://maps.google.com/?q=Cilandak+Jakarta+Selatan',
  instagram: 'https://instagram.com/',
}

export const menu = [
  { id: 1, name: 'Senja Aren Latte', category: 'Kopi', price: 32000, description: 'Espresso house blend, susu segar, dan gula aren buatan sendiri.', image: 'photo-1461023058943-07fcbe16d735', tag: 'Favorit' },
  { id: 2, name: 'Velvet Cappuccino', category: 'Kopi', price: 30000, description: 'Double ristretto dengan microfoam lembut dan taburan kakao.', image: 'photo-1570968915860-54d5c301fa9f', tag: 'Best seller' },
  { id: 3, name: 'V60 Flores Bajawa', category: 'Manual brew', price: 35000, description: 'Seduhan bersih dengan karakter cokelat, rempah, dan jeruk.', image: 'photo-1495474472287-4d71bcdd2085', tag: 'Single origin' },
  { id: 4, name: 'Cold Brew Citrus', category: 'Kopi', price: 34000, description: 'Cold brew 18 jam, sparkling water, dan sentuhan jeruk.', image: 'photo-1517701604599-bb29b565090c', tag: 'Baru' },
  { id: 5, name: 'Matcha Cloud', category: 'Non-kopi', price: 33000, description: 'Matcha ceremonial grade dan susu oat dengan foam dingin.', image: 'photo-1515823064-d6e0c04616a7', tag: 'Baru' },
  { id: 6, name: 'Chocolate Sea Salt', category: 'Non-kopi', price: 32000, description: 'Cokelat artisan pekat, susu, dan krim garam laut.', image: 'photo-1542990253-0b8be4a5e5a5', tag: '' },
  { id: 7, name: 'Butter Croissant', category: 'Pastry', price: 26000, description: 'Pastry berlapis renyah, dipanggang hangat setiap pagi.', image: 'photo-1555507036-ab1f4038808a', tag: 'Favorit' },
  { id: 8, name: 'Banana Bread', category: 'Pastry', price: 28000, description: 'Roti pisang lembap dengan walnut panggang dan madu.', image: 'photo-1608198093002-ad4e0054846a', tag: '' },
]

export const rooms = [
  { name: 'Ruang Teduh', type: 'Private room', capacity: '6–8 orang', description: 'Ruang tenang untuk diskusi tim, sesi kreatif, atau makan bersama. Bisa ditata sesuai kebutuhan.', image: 'photo-1497366754035-f200968a6e72', facilities: ['Layar presentasi', 'Papan tulis', 'Stop kontak', 'Air mineral'] },
  { name: 'Meja Panjang', type: 'Shared meeting table', capacity: '4–6 orang', description: 'Area komunal yang terang dan santai untuk catch-up, kerja kolaboratif, atau obrolan panjang.', image: 'photo-1497366216548-37526070297c', facilities: ['Wi-Fi cepat', 'Stop kontak', 'Kopi & kudapan', 'Akses umum'] },
]

export const photos = [
  { image: 'photo-1445116572660-236099ec97a0', alt: 'Bar kopi dan suasana hangat kedai', label: 'Bar kopi' },
  { image: 'photo-1493854672347-9c93b5e1e2c5', alt: 'Sudut duduk yang nyaman di coffee shop', label: 'Sudut nyaman' },
  { image: 'photo-1442512595331-e89e73853f31', alt: 'Kopi diseduh dengan penuh perhatian', label: 'Ritual seduh' },
  { image: 'photo-1442975631115-c4f7b05b8a2c', alt: 'Cahaya sore di meja coffee shop', label: 'Cahaya sore' },
]

export const imageUrl = (id: string, width = 900) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=80`
export const formatPrice = (price: number) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(price)
