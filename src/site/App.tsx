import { useEffect, useState, type ReactNode } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Link, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import { ArrowDown, ArrowRight, ArrowUpRight, CalendarDays, Check, Clock3, Coffee, Instagram, MapPin, Menu as MenuIcon, X } from 'lucide-react'
import { formatPrice, imageUrl, menu, photos, rooms, shop } from './data'

const navItems = [
  { to: '/', label: 'Beranda', end: true },
  { to: '/menu', label: 'Menu di Coffeeshop' },
  { to: '/reservasi', label: 'Reservasi Tempat' },
]

function Header() {
  const [open, setOpen] = useState(false)
  const location = useLocation()
  useEffect(() => setOpen(false), [location.pathname])
  return <header className="site-header" id="top">
    <div className="topnote"><span>GOOD COFFEE, SLOW MOMENTS</span><span>JAKARTA SELATAN · EST. 2024</span></div>
    <div className="nav-wrap">
      <Link to="/" className="brand" aria-label="Ruang Senja, beranda"><span className="brand-mark"><Coffee size={18} strokeWidth={1.6} /></span><span>ruang<span className="brand-light">senja</span><small>COFFEE & SPACE</small></span></Link>
      <button className="mobile-toggle" aria-label={open ? 'Tutup navigasi' : 'Buka navigasi'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <MenuIcon />}</button>
      <nav className={open ? 'main-nav is-open' : 'main-nav'} aria-label="Navigasi utama">{navItems.map(item => <NavLink key={item.to} to={item.to} end={item.end} className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>{item.label}</NavLink>)}<Link className="nav-book" to="/reservasi">Kunjungi kami <ArrowUpRight size={15}/></Link></nav>
    </div>
  </header>
}

function Footer() {
  return <footer className="footer"><div className="footer-main"><div><Link to="/" className="brand footer-brand"><span className="brand-mark"><Coffee size={18}/></span><span>ruang<span className="brand-light">senja</span><small>COFFEE & SPACE</small></span></Link><p>Kopi yang diracik dengan hati.<br/>Ruang untuk kembali jadi diri sendiri.</p></div><div><span className="footer-label">TEMUKAN KAMI</span><a href={shop.map} target="_blank" rel="noreferrer">{shop.address} <ArrowUpRight size={13}/></a><span>{shop.hours}</span></div><div><span className="footer-label">SAPA KAMI</span><a href={`https://wa.me/${shop.whatsapp}`} target="_blank" rel="noreferrer">WhatsApp · {shop.phone} <ArrowUpRight size={13}/></a><a href={shop.instagram} target="_blank" rel="noreferrer">Instagram <Instagram size={13}/></a></div></div><div className="footer-bottom"><span>© 2024 Ruang Senja Coffee & Space</span><span className="sample-note">Informasi bisnis pada situs ini adalah konten contoh.</span><a href="#top">Kembali ke atas ↑</a></div></footer>
}

function Reveal({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const reduce = useReducedMotion()
  return <motion.div className={className} initial={reduce ? false : { opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: reduce ? 0 : 0.65, delay: reduce ? 0 : delay, ease: [0.22, 1, 0.36, 1] }}>{children}</motion.div>
}

function PageFrame({ children }: { children: ReactNode }) {
  const location = useLocation()
  const reduce = useReducedMotion()
  return <><Header/><AnimatePresence mode="wait"><motion.main key={location.pathname} initial={reduce ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={reduce ? undefined : { opacity: 0, y: -6 }} transition={{ duration: reduce ? 0 : 0.28 }} id="main">{children}</motion.main></AnimatePresence><Footer/></>
}

function Eyebrow({ children }: { children: ReactNode }) { return <span className="eyebrow"><span/> {children}</span> }

function SectionHeading({ kicker, title, copy, link }: { kicker: string; title: ReactNode; copy?: string; link?: { to: string; label: string } }) {
  return <div className="section-heading"><div><Eyebrow>{kicker}</Eyebrow><h2>{title}</h2></div><div className="heading-aside">{copy && <p>{copy}</p>}{link && <Link className="text-link" to={link.to}>{link.label}<ArrowRight size={16}/></Link>}</div></div>
}

function MenuCard({ item, index = 0 }: { item: typeof menu[number]; index?: number }) {
  return <Reveal delay={(index % 3) * 0.07}><article className="menu-card"><Link to="/menu" className="menu-image"><img src={imageUrl(item.image, 700)} alt={item.name} loading="lazy"/><span className="image-arrow"><ArrowUpRight size={16}/></span>{item.tag && <span className="menu-tag">{item.tag}</span>}</Link><div className="menu-card-body"><div><span className="menu-category">{item.category}</span><h3>{item.name}</h3></div><span className="menu-price">{formatPrice(item.price)}</span><p>{item.description}</p></div></article></Reveal>
}

function Home() {
  const favorites = menu.slice(0, 3)
  return <>
    <section className="hero" id="top"><div className="hero-copy"><Eyebrow>KOPI & RUANG UNTUK JEDA</Eyebrow><h1>Hari yang baik<br/>dimulai dari <em>jeda.</em></h1><p>Secangkir kopi yang diracik perlahan, di ruang yang terasa seperti pulang. Mampir sebentar, tinggal sedikit lebih lama.</p><div className="hero-actions"><Link className="button button-dark" to="/menu">Jelajahi menu <ArrowRight size={16}/></Link><Link className="button button-outline" to="/reservasi">Pesan ruang <CalendarDays size={16}/></Link></div><div className="hero-foot"><div className="hero-stars">★★★★★ <span>4.9 dari 500+ cerita</span></div><span className="hero-open"><i/> Buka hari ini · 08.00–22.00</span></div></div><div className="hero-visual"><img src={imageUrl('photo-1445116572660-236099ec97a0', 1500)} alt="Interior hangat Ruang Senja dengan bar kopi" fetchPriority="high"/><div className="hero-image-shade"/><div className="hero-stamp"><span>BREWED<br/>WITH</span><strong>♥</strong><span>INTENTION</span></div><div className="hero-caption"><span>01 / 04</span><span>SEBUAH SUDUT DI CILANDAK</span><ArrowDown size={16}/></div></div></section>
    <div className="ticker" aria-label="Kopi yang baik, hari yang baik"><div className="ticker-track">{Array.from({ length: 4 }).map((_, i) => <span key={i}>KOPI YANG BAIK <b>✳</b> HARI YANG BAIK <b>✳</b> TAKE YOUR TIME <b>✳</b></span>)}</div></div>
    <section className="intro section-shell"><Reveal className="intro-note"><Eyebrow>SEDIKIT TENTANG KAMI</Eyebrow><p>Di tengah hari yang berlari, kami percaya ada indahnya <em>berhenti sejenak.</em></p><Link className="text-link" to="/reservasi">Temukan ruangmu<ArrowRight size={16}/></Link></Reveal><Reveal className="intro-image" delay={0.1}><img src={imageUrl('photo-1493854672347-9c93b5e1e2c5', 1000)} alt="Salah satu sudut duduk di Ruang Senja" loading="lazy"/><span>RUANG YANG MENGERTI RITMEMU</span></Reveal><Reveal className="intro-stat" delay={0.2}><strong>01<span>—</span></strong><p>Ruang nyaman<br/>untuk setiap cerita.</p><span className="stat-line"/></Reveal></section>
    <section className="featured section-shell"><SectionHeading kicker="DARI BAR KAMI" title={<>Favorit untuk<br/><em>menemani hari.</em></>} copy="Diracik dengan biji pilihan dan bahan yang kami kenal baik. Mulai dari yang akrab, temukan yang baru." link={{ to: '/menu', label: 'Lihat semua menu' }}/><div className="menu-grid home-menu">{favorites.map((item, i) => <MenuCard key={item.id} item={item} index={i}/>)}</div></section>
    <section className="quote-band"><div className="quote-backdrop"/><Reveal className="quote-content"><Eyebrow>TAKE YOUR TIME</Eyebrow><blockquote>“Tak semua hal perlu buru-buru.<br/>Kopi ini juga.”</blockquote><span>— CATATAN KECIL DARI KAMI</span></Reveal></section>
    <section className="gallery-section section-shell"><SectionHeading kicker="LEBIH DARI SEKADAR KOPI" title={<>Sudut kecil, <em>rasa besar.</em></>} copy="Selalu ada tempat untuk duduk sebentar, bertukar kabar, dan membiarkan sore berjalan."/><div className="gallery-grid">{photos.map((photo, i) => <Reveal key={photo.label} className={`gallery-item gallery-${i + 1}`} delay={i * 0.06}><img src={imageUrl(photo.image, 900)} alt={photo.alt} loading="lazy"/><span>{photo.label}</span></Reveal>)}</div></section>
    <section className="visit-section section-shell"><Reveal className="visit-card"><div className="visit-text"><Eyebrow>KAMI MENUNGGU DI SINI</Eyebrow><h2>Temukan jalan<br/>menuju <em>senja.</em></h2><p>Jl. Contoh No. 24, Cilandak<br/>Jakarta Selatan</p><div className="visit-meta"><span><Clock3 size={16}/> Setiap hari, 08.00–22.00</span><span><MapPin size={16}/> Parkir tersedia</span></div><a className="button button-light" href={shop.map} target="_blank" rel="noreferrer">Buka peta <ArrowUpRight size={16}/></a></div><div className="visit-map"><img src={imageUrl('photo-1442975631115-c4f7b05b8a2c', 1000)} alt="Cahaya sore menyentuh meja kedai" loading="lazy"/><div className="map-pin"><MapPin size={18}/><span>RUANG SENJA</span></div></div></Reveal><Reveal className="room-teaser"><span>01 / PRIVATE ROOM</span><div><h3>Ruang untuk<br/><em>ide-ide besar.</em></h3><p>Meeting kecil terasa lebih istimewa dengan kopi yang selalu siap.</p></div><Link to="/reservasi" aria-label="Lihat pilihan ruang untuk reservasi" className="round-link"><ArrowUpRight/></Link><img src={imageUrl(rooms[0].image, 750)} alt="Ruang meeting dengan meja untuk diskusi" loading="lazy"/></Reveal></section>
    <section className="closing-cta"><Eyebrow>MEJA KAMI SELALU SIAP</Eyebrow><h2>Ada cerita yang ingin<br/><em>kamu bawa?</em></h2><Link className="button button-dark" to="/reservasi">Rencanakan kunjungan <ArrowRight size={16}/></Link></section>
  </>
}

function PageHero({ number, kicker, title, copy, image, alt }: { number: string; kicker: string; title: ReactNode; copy: string; image: string; alt: string }) {
  return <section className="page-hero"><div className="page-hero-copy"><Eyebrow>{kicker}</Eyebrow><h1>{title}</h1><p>{copy}</p><span className="page-number">{number} <i/> 03</span></div><div className="page-hero-img"><img src={imageUrl(image, 1400)} alt={alt} fetchPriority="high"/></div></section>
}

function MenuPage() {
  const [category, setCategory] = useState('Semua')
  const categories = ['Semua', ...Array.from(new Set(menu.map(item => item.category)))]
  const filtered = category === 'Semua' ? menu : menu.filter(item => item.category === category)
  return <><PageHero number="02" kicker="DARI DAPUR & BAR KAMI" title={<>Menu yang<br/><em>punya cerita.</em></>} copy="Dibuat dari bahan yang kami percaya, diracik dengan waktu yang cukup. Temukan teman kecil untuk harimu." image="photo-1495474472287-4d71bcdd2085" alt="Barista menuang kopi dengan metode pour over"/><section className="menu-feature section-shell"><div className="menu-feature-title"><Eyebrow>SELALU JADI PILIHAN</Eyebrow><h2>Paling <em>disayang.</em></h2><p>Segelas yang selalu punya alasan untuk dipesan lagi.</p></div><div className="menu-grid">{menu.filter(i => i.tag === 'Best seller' || i.tag === 'Favorit').slice(0, 3).map((item, i) => <MenuCard key={item.id} item={item} index={i}/>)}</div></section><section className="new-menu section-shell"><div className="new-menu-image"><img src={imageUrl('photo-1517701604599-bb29b565090c', 1200)} alt="Cold brew dengan es dan jeruk" loading="lazy"/><span className="new-menu-badge">BARU<br/>DI BULAN INI</span></div><div className="new-menu-copy"><Eyebrow>SEASONAL POUR</Eyebrow><h2>Segar, ringan,<br/><em>dan tak biasa.</em></h2><p>Cold Brew Citrus memadukan kopi seduh dingin selama 18 jam, sparkling water, dan aroma jeruk. Seperti sore cerah di dalam gelas.</p><span className="new-price">{formatPrice(menu[3].price)} <small>· tersedia dingin</small></span><Link className="text-link" to="#katalog">Temukan di menu<ArrowRight size={16}/></Link></div></section><section id="katalog" className="catalog section-shell"><SectionHeading kicker="PILIH SESUAI SUASANA" title={<>Menu <em>lengkap.</em></>} copy="Dari espresso pagi sampai camilan menjelang pulang."/><div className="filters" role="group" aria-label="Filter kategori menu">{categories.map(item => <button key={item} className={category === item ? 'filter-button selected' : 'filter-button'} aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</button>)}</div><div className="menu-grid">{filtered.map((item, i) => <MenuCard key={item.id} item={item} index={i}/>)}</div><p className="catalog-note">Harga dan ketersediaan adalah contoh dan dapat berubah.</p></section><section className="menu-bottom-cta"><span>ADA PERTANYAAN TENTANG MENU?</span><a href={`https://wa.me/${shop.whatsapp}`} target="_blank" rel="noreferrer">Tanya barista kami <ArrowUpRight size={16}/></a></section></>
}

function RoomCard({ room, index }: { room: typeof rooms[number]; index: number }) {
  return <Reveal delay={index * 0.12}><article className="room-card"><div className="room-image"><img src={imageUrl(room.image, 1100)} alt={`Interior ${room.name}`} loading="lazy"/><span className="room-index">0{index + 1} / RUANG</span></div><div className="room-detail"><div className="room-heading"><div><Eyebrow>{room.type}</Eyebrow><h2>{room.name}</h2></div><span className="capacity">{room.capacity}</span></div><p>{room.description}</p><div className="facility-list">{room.facilities.map(f => <span key={f}><Check size={14}/>{f}</span>)}</div><a className="text-link" href={`https://wa.me/${shop.whatsapp}?text=${encodeURIComponent(`Halo Ruang Senja, saya ingin bertanya tentang reservasi ${room.name}.`)}`} target="_blank" rel="noreferrer">Tanyakan ketersediaan <ArrowRight size={16}/></a></div></article></Reveal>
}

function ReservationPage() {
  return <><PageHero number="03" kicker="BERKUMPUL, BERBAGI, BERKREASI" title={<>Ruang baik<br/>untuk <em>ide baru.</em></>} copy="Pertemuan kecil, diskusi yang seru, atau sekadar menyamakan pikiran. Kami siapkan ruang dan kopi, kamu bawa ceritanya." image="photo-1497366754035-f200968a6e72" alt="Ruang meeting hangat dengan meja panjang dan cahaya alami"/><section className="room-intro section-shell"><Reveal><Eyebrow>PILIH RUANGMU</Eyebrow><h2>Semua terasa lebih dekat<br/>saat <em>duduk bersama.</em></h2></Reveal><Reveal><p>Dua pilihan ruang untuk menemani rencana yang berbeda. Hubungi kami untuk cek jadwal dan detail kebutuhanmu.</p></Reveal></section><section className="rooms-list section-shell">{rooms.map((room, i) => <RoomCard key={room.name} room={room} index={i}/>)}</section><section className="reservation-contact"><div className="contact-text"><Eyebrow>LANGKAH BERIKUTNYA SEDERHANA</Eyebrow><h2>Mulai dari<br/><em>sebuah sapaan.</em></h2><p>Kirim tanggal, jumlah tamu, dan ruang yang kamu inginkan. Tim kami akan bantu cek jadwal dan menjawab pertanyaanmu lewat WhatsApp.</p><a className="button button-light" href={`https://wa.me/${shop.whatsapp}?text=${encodeURIComponent('Halo Ruang Senja, saya ingin bertanya tentang reservasi ruang.')}`} target="_blank" rel="noreferrer">Hubungi via WhatsApp <ArrowUpRight size={16}/></a><span className="contact-phone">{shop.phone}</span></div><div className="contact-steps"><div><span>01</span><div><strong>Kirim detail rencana</strong><p>Tanggal, jam, jumlah orang, dan pilihan ruang.</p></div><ArrowRight size={16}/></div><div><span>02</span><div><strong>Tunggu konfirmasi</strong><p>Kami cek ketersediaan dan kebutuhanmu.</p></div><ArrowRight size={16}/></div><div><span>03</span><div><strong>Datang & nikmati</strong><p>Kami siapkan ruang dan kopi terbaik.</p></div><Coffee size={16}/></div></div></section><section className="contact-bottom section-shell"><span>INGIN TAHU LEBIH BANYAK?</span><a href={shop.map} target="_blank" rel="noreferrer">Temukan kami di Cilandak <MapPin size={15}/></a></section></>
}

export default function App() {
  const location = useLocation()
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' }) }, [location.pathname])
  return <PageFrame><Routes location={location}><Route path="/" element={<Home/>}/><Route path="/menu" element={<MenuPage/>}/><Route path="/reservasi" element={<ReservationPage/>}/><Route path="*" element={<Home/>}/></Routes></PageFrame>
}
