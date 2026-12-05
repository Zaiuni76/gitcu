/* =========================================================
   بيانات المتجر — المصدر الوحيد الموحّد لكل صفحات الموقع
   تُستعمل في: المتجر، التوصيات، صفحة التفاصيل
   ========================================================= */

const ALL_COMPUTERS = [
    {
        id: 0,
        name: "MSI GF63 Thin 11",
        brand: "MSI",
        price: 900,
        type: "gaming",
        image: "img/msi.jpg",
        tagline: "حاسوب ألعاب خفيف بأداء قوي وسعر منافس",
        specs: [
            { label: "المعالج (CPU)", value: "Intel Core i7-11800H" },
            { label: "عدد الأنوية", value: "8 أنوية / 16 مسار" },
            { label: "كرت الشاشة (GPU)", value: "NVIDIA GeForce RTX 3050" },
            { label: "الرام (RAM)", value: "16GB DDR4" },
            { label: "التخزين", value: "512GB SSD NVMe" },
            { label: "الشاشة", value: "15.6 بوصة — 144Hz" },
            { label: "الدقة", value: "1920 × 1080 FHD" },
            { label: "البطارية", value: "حتى 7 ساعات" },
            { label: "نظام التشغيل", value: "Windows 11" }
        ]
    },
    {
        id: 1,
        name: "Dell Inspiron 14",
        brand: "Dell",
        price: 350,
        type: "programming",
        image: "img/LAENVA.jpg",
        tagline: "خيار عملي للمبرمجين وطلبة الجامعة",
        specs: [
            { label: "المعالج (CPU)", value: "Intel Core i5-1135G7" },
            { label: "عدد الأنوية", value: "4 أنوية / 8 مسار" },
            { label: "كرت الشاشة (GPU)", value: "Intel Iris Xe" },
            { label: "الرام (RAM)", value: "8GB DDR4" },
            { label: "التخزين", value: "256GB SSD NVMe" },
            { label: "الشاشة", value: "14 بوصة FHD" },
            { label: "الدقة", value: "1920 × 1080" },
            { label: "البطارية", value: "حتى 8 ساعات" },
            { label: "نظام التشغيل", value: "Windows 11" }
        ]
    },
    {
        id: 2,
        name: "Dell Inspiron 15",
        brand: "Dell",
        price: 250,
        type: "browsing",
        image: "img/Dell inspiarin.jpg",
        tagline: "الأنسب للتصفح والعمل المكتبي اليومي",
        specs: [
            { label: "المعالج (CPU)", value: "Intel Core i3-1005G1" },
            { label: "عدد الأنوية", value: "2 نواة / 4 مسار" },
            { label: "كرت الشاشة (GPU)", value: "Intel UHD Graphics" },
            { label: "الرام (RAM)", value: "4GB DDR4" },
            { label: "التخزين", value: "128GB SSD" },
            { label: "الشاشة", value: "15.6 بوصة HD" },
            { label: "الدقة", value: "1366 × 768" },
            { label: "البطارية", value: "حتى 6 ساعات" },
            { label: "نظام التشغيل", value: "Windows 10 / 11" }
        ]
    },
    {
        id: 3,
        name: "Acer Swift 3",
        brand: "Acer",
        price: 550,
        type: "editing",
        image: "img/Acer Swift 3.jpg",
        tagline: "خفيف وسريع، مثالي للمونتاج والتنقل",
        specs: [
            { label: "المعالج (CPU)", value: "AMD Ryzen 5 4500U" },
            { label: "عدد الأنوية", value: "6 أنوية" },
            { label: "كرت الشاشة (GPU)", value: "AMD Radeon Graphics" },
            { label: "الرام (RAM)", value: "8GB DDR4" },
            { label: "التخزين", value: "512GB SSD NVMe" },
            { label: "الشاشة", value: "14 بوصة FHD IPS" },
            { label: "الدقة", value: "1920 × 1080" },
            { label: "البطارية", value: "حتى 11 ساعة" },
            { label: "نظام التشغيل", value: "Windows 11" }
        ]
    },
    {
        id: 4,
        name: "Microsoft Surface Go 3",
        brand: "Microsoft",
        price: 400,
        type: "programming",
        image: "img/microsoft surface go 3.jpg",
        tagline: "جهاز لوحي 2-in-1 خفيف للعمل والبرمجة",
        specs: [
            { label: "المعالج (CPU)", value: "Intel Processor N200" },
            { label: "عدد الأنوية", value: "4 أنوية" },
            { label: "التردد", value: "يصل إلى 3.7 GHz" },
            { label: "كرت الشاشة (GPU)", value: "Intel UHD Graphics" },
            { label: "الرام (RAM)", value: "8GB LPDDR5" },
            { label: "التخزين", value: "128GB / 256GB UFS" },
            { label: "الشاشة", value: "10.5 بوصة PixelSense" },
            { label: "الدقة", value: "1920 × 1280" },
            { label: "اللمس", value: "10 نقاط لمس" },
            { label: "نظام التشغيل", value: "Windows 11 Pro" },
            { label: "البطارية", value: "حتى 12.5 ساعة" }
        ]
    },
    {
        id: 5,
        name: "Apple MacBook Air M1",
        brand: "Apple",
        price: 850,
        type: "editing",
        image: "img/macbook air.jpg",
        tagline: "أداء صامت وبطارية تدوم طوال اليوم",
        specs: [
            { label: "المعالج (CPU)", value: "Apple M1 — 8 أنوية" },
            { label: "كرت الشاشة (GPU)", value: "Apple M1 7-core" },
            { label: "الرام (RAM)", value: "8GB موحّد" },
            { label: "التخزين", value: "256GB SSD" },
            { label: "الشاشة", value: "13.3 بوصة Retina" },
            { label: "الدقة", value: "2560 × 1600" },
            { label: "البطارية", value: "حتى 18 ساعة" },
            { label: "نظام التشغيل", value: "macOS" }
        ]
    },
    {
        id: 6,
        name: "Dell XPS 13",
        brand: "Dell",
        price: 1000,
        type: "gaming",
        image: "img/Dall xps 13.jpg",
        tagline: "تصميم فاخر وإطار شاشة شبه معدوم",
        specs: [
            { label: "المعالج (CPU)", value: "Intel Core i7-1165G7" },
            { label: "عدد الأنوية", value: "4 أنوية / 8 مسار" },
            { label: "كرت الشاشة (GPU)", value: "Intel Iris Xe" },
            { label: "الرام (RAM)", value: "16GB LPDDR4x" },
            { label: "التخزين", value: "512GB SSD NVMe" },
            { label: "الشاشة", value: "13.4 بوصة 4K_touch" },
            { label: "الدقة", value: "3840 × 2400" },
            { label: "البطارية", value: "حتى 12 ساعة" },
            { label: "نظام التشغيل", value: "Windows 11" }
        ]
    },
    {
        id: 7,
        name: "Lenovo ThinkPad T14",
        brand: "Lenovo",
        price: 900,
        type: "editing",
        image: "img/lenovo thinkpad t14.jpg",
        tagline: "عتاد مؤسسي متين للاستخدام المكثف",
        specs: [
            { label: "المعالج (CPU)", value: "AMD Ryzen 7 PRO 4750U" },
            { label: "عدد الأنوية", value: "8 أنوية" },
            { label: "كرت الشاشة (GPU)", value: "AMD Radeon" },
            { label: "الرام (RAM)", value: "16GB DDR4" },
            { label: "التخزين", value: "512GB SSD NVMe" },
            { label: "الشاشة", value: "14 بوصة FHD IPS" },
            { label: "الدقة", value: "1920 × 1080" },
            { label: "البطارية", value: "حتى 10 ساعات" },
            { label: "نظام التشغيل", value: "Windows 11 Pro" }
        ]
    },
    {
        id: 8,
        name: "Microsoft Surface Pro 9",
        brand: "Microsoft",
        price: 1100,
        type: "programming",
        image: "img/micrwsoft surfas pro 9.jpg",
        tagline: "جهاز لوحي احترافي بكيبورد قابل للفصل",
        specs: [
            { label: "المعالج (CPU)", value: "Intel Core i5-1235U" },
            { label: "عدد الأنوية", value: "10 أنوية (2P + 8E)" },
            { label: "كرت الشاشة (GPU)", value: "Intel Iris Xe" },
            { label: "الرام (RAM)", value: "16GB LPDDR5" },
            { label: "التخزين", value: "256GB / 512GB SSD" },
            { label: "الشاشة", value: "13 بوصة PixelSense Flow" },
            { label: "الدقة", value: "2880 × 1920 — 120Hz" },
            { label: "اللمس", value: "نعم + قلم Surface" },
            { label: "نظام التشغيل", value: "Windows 11" },
            { label: "البطارية", value: "حتى 15.5 ساعة" }
        ]
    }
];

/* أسماء الأصناف بالعربية + الأيقونات (تُستعمل في كل الصفحات) */
const TYPE_META = {
    gaming:     { label: "ألعاب",     icon: "🎮", hint: "أقوى كروت شاشة لتشغيل الألعاب الحديثة" },
    editing:    { label: "مونتاج",    icon: "🎬", hint: "معالجة فيديو وتصميم بسلاسة" },
    programming:{ label: "برمجة",     icon: "💻", hint: "بيئة تطوير مريحة وسريعة" },
    browsing:   { label: "تصفح عادي", icon: "🌐", hint: "لمهام المكتب والدراسة اليومية" }
};

/* أدوات مساعدة موحّدة */
function getComputerById(id) {
    const numId = parseInt(id, 10);
    return ALL_COMPUTERS.find(c => c.id === numId) || null;
}

function formatPrice(value) {
    return "$" + Number(value).toLocaleString("en-US");
}

function typeMeta(type) {
    return TYPE_META[type] || { label: type, icon: "💻", hint: "" };
}
