export interface MenuItem {
  id: string;
  name: string;
  category: string;
  price: string;
  description: string;
  image: string;
  featured?: boolean;
  featuredOrder?: number;
}

export const MENU_CATEGORIES = ["Semua", "Coffee", "Non-Coffee", "Pastry", "Main Course"];

export const MENU_DATA: MenuItem[] = [
  {
    id: "c1",
    name: "Sinom Signature Latte",
    category: "Coffee",
    price: "Rp 35.000",
    description: "Espresso house blend kami dipadukan dengan susu creamy dan sentuhan sirup aren spesial rahasia dapur Sinom.",
    image: "/images/menu-placeholder.webp",
    featured: true,
    featuredOrder: 1,
  },
  {
    id: "c2",
    name: "Classic Cappuccino",
    category: "Coffee",
    price: "Rp 32.000",
    description: "Komposisi seimbang antara espresso pekat, susu steam, dan foam lembut yang tebal.",
    image: "/images/menu-placeholder.webp"
  },
  {
    id: "c3",
    name: "Japanese Iced Coffee",
    category: "Coffee",
    price: "Rp 30.000",
    description: "Kopi seduh manual V60 yang didinginkan seketika untuk menjaga aroma floral dan fruity-nya.",
    image: "/images/menu-placeholder.webp",
    featured: true,
    featuredOrder: 2,
  },
  {
    id: "nc1",
    name: "Matcha Fusion",
    category: "Non-Coffee",
    price: "Rp 38.000",
    description: "Bubuk matcha premium Uji Jepang yang di-whisk sempurna dipadukan dengan susu segar.",
    image: "/images/menu-placeholder.webp",
    featured: true,
    featuredOrder: 3,
  },
  {
    id: "nc2",
    name: "Artisan Chocolate",
    category: "Non-Coffee",
    price: "Rp 35.000",
    description: "Cokelat hitam pekat 70% yang dilelehkan dengan susu, menghasilkan rasa rich dan comforting.",
    image: "/images/menu-placeholder.webp"
  },
  {
    id: "p1",
    name: "Butter Croissant",
    category: "Pastry",
    price: "Rp 25.000",
    description: "Croissant klasik bergaya Prancis dengan tekstur flaky dan aroma mentega yang menggugah selera.",
    image: "/images/menu-placeholder.webp"
  },
  {
    id: "p2",
    name: "Almond Pain au Chocolat",
    category: "Pastry",
    price: "Rp 32.000",
    description: "Pastry renyah berlapis dengan isian cokelat lumer dan taburan kacang almond panggang.",
    image: "/images/menu-placeholder.webp",
    featured: true,
    featuredOrder: 4,
  },
  {
    id: "m1",
    name: "Nasi Goreng Sinom",
    category: "Main Course",
    price: "Rp 45.000",
    description: "Nasi goreng rempah khas nusantara dengan topping ayam katsu goreng renyah dan telur mata sapi.",
    image: "/images/menu-placeholder.webp",
    featured: true,
    featuredOrder: 5,
  },
  {
    id: "m2",
    name: "Spaghetti Aglio Olio",
    category: "Main Course",
    price: "Rp 42.000",
    description: "Pasta klasik Italia dengan paduan minyak zaitun, irisan bawang putih, cabai kering, dan potongan smoked beef.",
    image: "/images/menu-placeholder.webp"
  },
];

export function getFeaturedMenu(): MenuItem[] {
  return MENU_DATA.filter((item) => item.featured).sort(
    (a, b) => (a.featuredOrder || 0) - (b.featuredOrder || 0)
  );
}
