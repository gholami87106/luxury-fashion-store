import type { NewProduct } from "@/db/schema";

const PERSIAN_DIGITS = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];

export function toPersianDigits(value: number | string): string {
  return String(value).replace(/\d/g, (digit) => PERSIAN_DIGITS[Number(digit)] ?? digit);
}

export function formatToman(amount: number): string {
  const formatted = Math.max(0, Math.round(amount)).toLocaleString("en-US");
  return `${toPersianDigits(formatted)} تومان`;
}

export function formatNumberPersian(amount: number): string {
  return toPersianDigits(Math.max(0, Math.round(amount)).toLocaleString("en-US"));
}

export interface CategoryCardItem {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  countLabel: string;
}

export const CATEGORY_CARDS: CategoryCardItem[] = [
  {
    id: "hoodies",
    title: "هودی و سویشرت",
    subtitle: "بافت سنگین و طراحی مینیمال روزمره",
    image: "/images/prod-nike-hoodie.jpg",
    countLabel: "کالکشن پاییز و زمستان",
  },
  {
    id: "coats",
    title: "پالتو و کاپشن",
    subtitle: "برش‌های دقیق با پارچه‌های پشمی و ضدآب",
    image: "/images/prod-women-coat.jpg",
    countLabel: "استایل رسمی و شهری",
  },
  {
    id: "tshirts",
    title: "تی‌شرت و تاپ",
    subtitle: "الیاف پنبه مرسریزه و ابریشم لطیف",
    image: "/images/cat-tshirt.jpg",
    countLabel: "ظرافت در جزئیات",
  },
  {
    id: "pants",
    title: "شلوار و جین",
    subtitle: "دنیم سلوج تیره و شلوارهای پارچه‌ای خوش‌دوخت",
    image: "/images/cat-jeans.jpg",
    countLabel: "فیت استاندارد و مدرن",
  },
];

export const CATEGORY_LABELS: Record<string, string> = {
  all: "همه محصولات",
  hoodies: "هودی و سویشرت",
  coats: "پالتو و کاپشن",
  tshirts: "تی‌شرت و تاپ",
  pants: "شلوار و جین",
  accessories: "اکسسوری",
};

export const GENDER_LABELS: Record<string, string> = {
  all: "همه استایل‌ها",
  women: "زنانه",
  men: "مردانه",
  unisex: "یونیسکس",
};

export interface HeroSlide {
  id: number;
  badge: string;
  title: string;
  description: string;
  ctaText: string;
  image: string;
  filterGender?: string;
  accentNote: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 1,
    badge: "جدیدترین کالکشن",
    title: "لباس‌های برند و خاص",
    description: "استایل خاص، اعتماد به نفس بیشتر",
    ctaText: "همین حالا خرید کنید",
    image: "/images/hero-1.jpg",
    filterGender: "all",
    accentNote: "کالکشن انحصاری ۲۰۲۶ • طراحی لوکس و مینیمال",
  },
  {
    id: 2,
    badge: "جدیدترین کالکشن • بانوان",
    title: "لباس‌های برند و خاص",
    description: "استایل خاص، اعتماد به نفس بیشتر — شکوه پارچه‌های کشمیر و برش‌های مدرن زنانه",
    ctaText: "همین حالا خرید کنید",
    image: "/images/hero-2.jpg",
    filterGender: "women",
    accentNote: "پالتوها و استایل‌های مجلسی زمستانی",
  },
  {
    id: 3,
    badge: "جدیدترین کالکشن • آقایان",
    title: "لباس‌های برند و خاص",
    description: "استایل خاص، اعتماد به نفس بیشتر — اصالت دوخت کلاسیک در کنار وقار مدرن",
    ctaText: "همین حالا خرید کنید",
    image: "/images/hero-3.jpg",
    filterGender: "men",
    accentNote: "کت، بافت و پوشاک پرمیوم مردانه",
  },
];

export const PRESET_PRODUCT_IMAGES = [
  { label: "هودی مشکی لوکس", url: "/images/prod-nike-hoodie.jpg" },
  { label: "بافت سرمه‌ای مردانه", url: "/images/prod-polo-knit.jpg" },
  { label: "پالتو شامپاینی زنانه", url: "/images/prod-women-coat.jpg" },
  { label: "کاپشن مشکی زمستانی", url: "/images/prod-adidas-jacket.jpg" },
  { label: "تی‌شرت و تاپ مشکی طلایی", url: "/images/cat-tshirt.jpg" },
  { label: "شلوار و جین ذغالی", url: "/images/cat-jeans.jpg" },
  { label: "کیف چرم و ساعت طلایی", url: "/images/cat-accessories.jpg" },
  {
    label: "کت مشکی و عینک لوکس",
    url: "https://images.pexels.com/photos/7921823/pexels-photo-7921823.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
  },
];

export const INITIAL_SAMPLE_PRODUCTS: NewProduct[] = [
  {
    name: "هودی نایک اورجینال",
    subtitle: "طرح نمونه استودیویی • پنبه دورس ۴۲۰ گرمی پرمیوم",
    category: "hoodies",
    gender: "men",
    price: 4850000,
    originalPrice: 5900000,
    discountPercent: 18,
    image: "/images/prod-nike-hoodie.jpg",
    gallery: ["/images/prod-nike-hoodie.jpg", "/images/hero-3.jpg"],
    description:
      "هودی مشکی مات با دوخت صنعتی دقیق، کلاه دولایه ایستاده و پارچه دورس سنگین بدون پرزدهی. طراحی‌شده برای استایل کژوال لوکس در فصول سرد سال (اطلاعات و قیمت نمونه نمایشی).",
    sizes: ["M", "L", "XL", "XXL"],
    colors: [
      { name: "مشکی ابسیدین", hex: "#0F131A" },
      { name: "سرمه‌ای تیره", hex: "#172033" },
      { name: "خاکستری ذغالی", hex: "#374151" },
    ],
    material: "۸۵٪ پنبه ارگانیک شانه شده • ۱۵٪ پلی‌استر تنفسی",
    isBestseller: true,
    inStock: true,
    rating: "۴.۹",
  },
  {
    name: "بافت مردانه پولو",
    subtitle: "طرح نمونه کلاسیک • پشم مرینوس لطیف",
    category: "hoodies",
    gender: "men",
    price: 5400000,
    originalPrice: null,
    discountPercent: 0,
    image: "/images/prod-polo-knit.jpg",
    gallery: ["/images/prod-polo-knit.jpg", "/images/hero-1.jpg"],
    description:
      "پلیور بافتنی مردانه با بافت ریز و تن‌خور اسلیم فیت استاندارد. هماهنگ با پیراهن رسمی یا تی‌شرت مینیمال برای جلسات کاری و دورهمی‌های شبانه (اطلاعات و قیمت نمونه نمایشی).",
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "سرمه‌ای شب", hex: "#111A2E" },
      { name: "مشکی کلاسیک", hex: "#0B0E14" },
      { name: "بژ شامپاینی", hex: "#C8AE7D" },
    ],
    material: "۱۰۰٪ پشم مرینوس لطیف ضدحساسیت",
    isBestseller: true,
    inStock: true,
    rating: "۴.۸",
  },
  {
    name: "پالتو زنانه شیک",
    subtitle: "طرح نمونه مزونی • فوتر کشمیر کمربنددار",
    category: "coats",
    gender: "women",
    price: 8950000,
    originalPrice: 11500000,
    discountPercent: 22,
    image: "/images/prod-women-coat.jpg",
    gallery: ["/images/prod-women-coat.jpg", "/images/hero-2.jpg"],
    description:
      "پالتو بلند زنانه با برش یقه انگلیسی، کمربند هم‌رنگ برای فرم‌دهی ظریف کمر و آستر ساتن ابریشمی. انتخابی بی‌نقص برای استایل زمستانی باشکوه (اطلاعات و قیمت نمونه نمایشی).",
    sizes: ["S", "M", "L"],
    colors: [
      { name: "شامپاینی گرم", hex: "#D2B48C" },
      { name: "مشکی مخملی", hex: "#0B0D12" },
    ],
    material: "۷۰٪ فوتر پشمی • ۳۰٪ کشمیر طبیعی",
    isBestseller: true,
    inStock: true,
    rating: "۵.۰",
  },
  {
    name: "کاپشن آدیداس اورجینال",
    subtitle: "طرح نمونه شهری • عایق حرارتی سبک و ضدآب",
    category: "coats",
    gender: "men",
    price: 7650000,
    originalPrice: 9800000,
    discountPercent: 22,
    image: "/images/prod-adidas-jacket.jpg",
    gallery: ["/images/prod-adidas-jacket.jpg", "/images/hero-3.jpg"],
    description:
      "کاپشن پافر مات با لایه بیرونی مقاوم در برابر باد و باران، زیپ‌های فلزی ضدزنگ و جیب‌های داخلی ایمن. گرمای فوق‌العاده بدون افزایش وزن لباس (اطلاعات و قیمت نمونه نمایشی).",
    sizes: ["M", "L", "XL", "XXL"],
    colors: [
      { name: "مشکی مات", hex: "#111318" },
      { name: "سرمه‌ای تیتانیوم", hex: "#1E293B" },
    ],
    material: "پلی‌آمید ضدآب • الیاف میکروترمال پرمیوم",
    isBestseller: true,
    inStock: true,
    rating: "۴.۹",
  },
  {
    name: "تی‌شرت مشکی مرسریزه گلدلاین",
    subtitle: "طرح نمونه اختصاصی • یقه گرد با جزئیات شامپاینی",
    category: "tshirts",
    gender: "men",
    price: 2680000,
    originalPrice: 3350000,
    discountPercent: 20,
    image: "/images/cat-tshirt.jpg",
    gallery: ["/images/cat-tshirt.jpg"],
    description:
      "تی‌شرت لوکس از پنبه مرسریزه مصر با درخشش ملایم و ایستایی عالی روی سرشانه. مقاوم در برابر تغییر فرم پس از شست‌وشو (اطلاعات و قیمت نمونه نمایشی).",
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "مشکی و طلایی", hex: "#121316" },
      { name: "سفید صدفی", hex: "#F1F5F9" },
    ],
    material: "۱۰۰٪ پنبه مرسریزه دولایه",
    isBestseller: false,
    inStock: true,
    rating: "۴.۷",
  },
  {
    name: "کت و تاپ ابریشمی نوآر زنانه",
    subtitle: "طرح نمونه مجلسی • ترکیب ساتن و کرپ درجه یک",
    category: "tshirts",
    gender: "women",
    price: 5250000,
    originalPrice: null,
    discountPercent: 0,
    image:
      "https://images.pexels.com/photos/6371801/pexels-photo-6371801.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
    gallery: [
      "https://images.pexels.com/photos/6371801/pexels-photo-6371801.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
    ],
    description:
      "ست تاپ ابریشمی و بلیزر مینیمال زنانه با تن‌خور مزونی، مناسب استایل‌های رسمی شبانه و مهمانی‌های خاص (اطلاعات و قیمت نمونه نمایشی).",
    sizes: ["S", "M", "L"],
    colors: [
      { name: "مشکی کلاسیک", hex: "#090B10" },
      { name: "نقره‌ای تیره", hex: "#64748B" },
    ],
    material: "کرپ ترک و ابریشم مصنوعی لطیف",
    isBestseller: false,
    inStock: true,
    rating: "۴.۸",
  },
  {
    name: "شلوار جین ذغالی سلوج اسلیم",
    subtitle: "طرح نمونه ایتالیایی • دنیم کشسان با سگک طلایی مات",
    category: "pants",
    gender: "men",
    price: 4290000,
    originalPrice: 5800000,
    discountPercent: 26,
    image: "/images/cat-jeans.jpg",
    gallery: ["/images/cat-jeans.jpg"],
    description:
      "شلوار جین ذغالی تیره با سنگ‌شوی ظریف دست‌ساز و بافت سلوج مقاوم که فرم ایده‌آلی در استایل رسمی-کژوال ایجاد می‌کند (اطلاعات و قیمت نمونه نمایشی).",
    sizes: ["30", "32", "34", "36"],
    colors: [
      { name: "ذغالی تیره", hex: "#1F242D" },
      { name: "سرمه‌ای ایندیگو", hex: "#172554" },
    ],
    material: "۹۸٪ دنیم سلوج • ۲٪ الاستین",
    isBestseller: false,
    inStock: true,
    rating: "۴.۸",
  },
  {
    name: "شلوار جین و ترنچ استایل زنانه",
    subtitle: "طرح نمونه مدرن • فاق بلند با برش راسته",
    category: "pants",
    gender: "women",
    price: 4650000,
    originalPrice: 6900000,
    discountPercent: 33,
    image:
      "https://images.pexels.com/photos/7859112/pexels-photo-7859112.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
    gallery: [
      "https://images.pexels.com/photos/7859112/pexels-photo-7859112.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
    ],
    description:
      "شلوار جین فاق بلند زنانه با دوخت تمیز و ایستایی کشیده که به زیبایی با انواع پالتو و بوت زمستانی ست می‌شود (اطلاعات و قیمت نمونه نمایشی).",
    sizes: ["36", "38", "40", "42"],
    colors: [
      { name: "آبی کلاسیک تیره", hex: "#1E3A5F" },
      { name: "مشکی ذغالی", hex: "#18181B" },
    ],
    material: "۱۰۰٪ دنیم خالص شسته‌شده",
    isBestseller: false,
    inStock: true,
    rating: "۴.۷",
  },
  {
    name: "ست کیف چرم طبیعی و ساعت کرنوگراف",
    subtitle: "طرح نمونه کلکسیونی • یراق‌آلات طلایی شامپاینی",
    category: "accessories",
    gender: "women",
    price: 9450000,
    originalPrice: 16800000,
    discountPercent: 44,
    image: "/images/cat-accessories.jpg",
    gallery: ["/images/cat-accessories.jpg"],
    description:
      "مجموعه اکسسوری لوکس شامل کیف دستی چرم طبیعی دوخت لوزی همراه با ساعت مچی صفحه مشکی-طلایی و عینک آفتابی پولاریزه (اطلاعات و قیمت نمونه نمایشی).",
    sizes: ["تک سایز"],
    colors: [{ name: "مشکی و طلایی شامپاینی", hex: "#D4AF37" }],
    material: "چرم طبیعی گاوی • استیل ضدزنگ ۳۰۴",
    isBestseller: false,
    inStock: true,
    rating: "۵.۰",
  },
  {
    name: "عینک آفتابی و شال کشمیر رویال",
    subtitle: "طرح نمونه ویژه حراج فصل • تا ۵۰٪ تخفیف",
    category: "accessories",
    gender: "unisex",
    price: 3450000,
    originalPrice: 6900000,
    discountPercent: 50,
    image:
      "https://images.pexels.com/photos/7921823/pexels-photo-7921823.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
    gallery: [
      "https://images.pexels.com/photos/7921823/pexels-photo-7921823.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
    ],
    description:
      "عینک آفتابی فریم استات دست‌ساز با محافظت UV400 همراه با طراحی مینیمال و شیک، مناسب استایل‌های روزمره و رسمی (اطلاعات و قیمت نمونه نمایشی).",
    sizes: ["تک سایز"],
    colors: [
      { name: "مشکی براق", hex: "#09090B" },
      { name: "قهوه‌ای هاوانا", hex: "#451A03" },
    ],
    material: "فریم استات ایتالیایی • لنز UV400",
    isBestseller: false,
    inStock: true,
    rating: "۴.۹",
  },
];
