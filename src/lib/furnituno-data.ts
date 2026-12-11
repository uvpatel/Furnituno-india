import type {
  BlogArticle,
  CategoryMeta,
  FaqItem,
  ProductItem,
  ProductSwatch,
  ProjectItem,
  RoomHotspot,
  ServicePillar,
  TestimonialItem,
} from "@/types/furnituno";

export const BRAND = {
  name: "FURNITUNO",
  fullName: "Furnituno India",
  parentBrand: "Maruti Furniture",
  parentFounded: 1981,
  founded: 2020,
  founder: "ID Harsh Kharadi",
  tagline: "Luxury at Your Fingertips",
  closingHeading: "Let’s Create Something Exceptional!",
  phone: "+91 94090 40767",
  phoneHref: "tel:+919409040767",
  email: "info@furnitunoindia.com",
  emailHref: "mailto:info@furnitunoindia.com",
  address: "Anand, Gujarat, India - 388001",
  catalogueUrl: "https://furnitunoindia.com/",
  copyright: "© 2026. All Rights Reserved.",
  socials: [
    { name: "Instagram", href: "https://instagram.com" },
    { name: "Facebook", href: "https://facebook.com" },
    { name: "Pinterest", href: "https://pinterest.com" },
    { name: "YouTube", href: "https://youtube.com" },
  ],
};

export const HERO_ASSETS = {
  pendants: "/sites/beetlepro/images/yQQP9C0OItZkU1PyrA1ebCez-8a7dda2601.webp",
  chair: "/sites/beetlepro/images/WtV6bChwdsRtUjODOTzTlvUw-35a3081966.png",
  aboutRoom: "/sites/beetlepro/images/4vaFOHNEvkJ0URxSAVefuWad-32d0493066.jpg",
  promoSofas: "/sites/beetlepro/images/DByytBdgCUgE8vHDNztr9Dbw-3194016c9f.jpg",
  promoDining: "/sites/beetlepro/images/pCsPtjey54WCexRjteTVxoZT-4312c17dc7.jpg",
  atelierLeft: "/sites/beetlepro/images/2oerIqAJZTw2nFu7DZ4ZO3nD-b95d19a6be.jpg",
  atelierRight: "/sites/beetlepro/images/YbUoxqyfee86Bdez8x9XJQwq-9ad2d161fe.jpg",
  livingScene: "/sites/beetlepro/images/ejBTa1nrwlRZNlot9APQJopb-a85083bf5f.jpg",
  modalImage: "/sites/beetlepro/images/I32qw5iOXfBm3zBdQ8gH651x-c1323520b8.jpg",
  workshopHero: "/sites/beetlepro/images/asV8uM18vWuJXVp2TJxDHdTZ-2c797d9c36.jpg",
  storyHands: "/sites/beetlepro/images/FvLsDgErmbPz2Xr7YJP0Nc2H-bf07ee7082.jpg",
  maker1: "/sites/beetlepro/images/2HvxQJAxpiLhrjo25SHxqovs-8f97743e90.jpg",
  maker2: "/sites/beetlepro/images/koLZxDLwlrktP0TFVGP4IkFP-47e4ab8a33.jpg",
  maker3: "/sites/beetlepro/images/tLmsJYvqOLVkPtfBb9aHRAny-d14784326a.jpg",
  showroom: "/sites/beetlepro/images/2BEYZsxf7LWAI5oqRvISbyvR-aed607ffb3.jpg",
};

const IMG = {
  sofaStudio: "/sites/beetlepro/images/RbE1IQKrJL4DIDx98CJnRi8e-01732ab6e9.webp",
  sofaHover: "/sites/beetlepro/images/VQyl5G8CPl0TK9KyqwmJPkdB-9298d58eb7.jpg",
  armchairStudio: "/sites/beetlepro/images/s7007jkufQE1JAdr1yg7QFUS-c6460cf414.webp",
  armchairHover: "/sites/beetlepro/images/33AIzad7WEjzdhlzZWrbwpmh-6a97205802.jpg",
  sideTableStudio: "/sites/beetlepro/images/vgJEeXn9AjjJpx2X2Bff1AGW-92a8d06c4b.webp",
  sideTableHover: "/sites/beetlepro/images/lhm5LndPPwpUCTq1nJtHoB5B-1e820b396c.jpg",
  sculptedTableStudio: "/sites/beetlepro/images/qHfIPs8Q0k50SXYiQGgfjYAn-aabb927e3b.webp",
  sculptedTableHover: "/sites/beetlepro/images/71ARylfGcBRZ65GypPKYaxSF-202ef5da9e.jpg",
  diningStudio: "/sites/beetlepro/images/fH0mkXFEqsfxU0KzmLC1kTEq-419330a74b.webp",
  diningHover: "/sites/beetlepro/images/S3EMDBo1XDhKPAK8UgQIOpvy-ac077286ef.jpg",
  chairStudio: "/sites/beetlepro/images/dfrESt5Oe24AG1OA6sworQbs-cef455350a.webp",
  chairHover: "/sites/beetlepro/images/zljm6UMyZupKEdHlW4AgCPGC-5143db2164.jpg",
  stoolStudio: "/sites/beetlepro/images/xxlBq8gmiVuc9JEpE0rdZSEw-c742f77972.webp",
  stoolHover: "/sites/beetlepro/images/xdCyI5hefi6CsbbM1M4jLV5f-6c7c5c1968.jpg",
  bedStudio: "/sites/beetlepro/images/I9cPBKVwGQPgYNxBIIUzwhoX-7cada0b3fe.webp",
  bedHover: "/sites/beetlepro/images/V6RVMuc9NIPjVGisAKHP7Tvh-816803c50c.jpg",
  nightstandStudio: "/sites/beetlepro/images/641NhQa9ioly1P8QYuPa6RJo-d63dd536a0.webp",
  nightstandHover: "/sites/beetlepro/images/qEh08xH99ZETzJTDeEPxZohW-3632bcdff8.jpg",
  poufStudio: "/sites/beetlepro/images/XEt8BsP9UQUkeuDYXSlBJ24T-858e1512f9.webp",
  poufHover: "/sites/beetlepro/images/cslQLnV37wMnhkjfOv26YDsR-70d7a12e03.jpg",
  pendantStudio: "/sites/beetlepro/images/A31T7ZIasmBySuRrUsNCyf4o-6d89f16f5c.webp",
  pendantHover: "/sites/beetlepro/images/EEqDK1JyOsqxrZqygm8AXueB-ce3de41fc2.jpg",
  chandelierStudio: "/sites/beetlepro/images/SZsEzzkYdgul8G5BT2cdVN0C-616007114a.webp",
  chandelierHover: "/sites/beetlepro/images/CFqzYqMBFDk1QxEY8eWkUfc9-19f68eb91a.jpg",
  trioLampStudio: "/sites/beetlepro/images/TLPuvEOLk3iG3N58RS7HXqXW-47d0883fd1.webp",
  trioLampHover: "/sites/beetlepro/images/RDl0LXdaBWhahuCOSq8MilGd-cd23994720.jpg",
  consoleStudio: "/sites/beetlepro/images/BnoXo6oJHM4frU8EfBuyWLQo-c190ede57e.webp",
  consoleHover: "/sites/beetlepro/images/z7flClWSSUVTqyFubw6V2EAk-322dbbf706.jpg",
  cabinetStudio: "/sites/beetlepro/images/qVgbGQVHue85NlG1sXCjbjhB-fc783c9272.webp",
  cabinetHover: "/sites/beetlepro/images/tTd70LJc2jr76Jv8PsffsvJz-fdd97f5a5c.jpg",
  shelfStudio: "/sites/beetlepro/images/ZyBxZyvKEEzrC6IV0zB0GNPh-75615e9b8b.webp",
  shelfHover: "/sites/beetlepro/images/9VEhqLzYLaGiFt6SLpQeyL5d-43f201fe07.jpg",
  vaseStudio: "/sites/beetlepro/images/EesCHFPlFipCqiyZeRu3VCmE-1b22978cdd.webp",
  vaseHover: "/sites/beetlepro/images/MENTieYLJVj9C3HjgZpWddlT-7437d8238f.jpg",
  bowlStudio: "/sites/beetlepro/images/kopkYw0zeaowlekGOdeAJo8j-30a011dcc9.webp",
  bowlHover: "/sites/beetlepro/images/muxfRZCNwTklmfJBQzsYi2N7-719868373f.jpg",
  printStudio: "/sites/beetlepro/images/hs6nPXxE0NCeLLRvrWknsroB-c9442f3172.webp",
  printHover: "/sites/beetlepro/images/eNYnyIkRfaJTrRciqDc50HM5-0cb94c97b1.jpg",
  standStudio: "/sites/beetlepro/images/CMGPSz0Em0Bu3dne0gsO1Ruy-526e1474a6.webp",
  standHover: "/sites/beetlepro/images/4gitJ14R9RPFv36MfV3H00A-e78c28c34e.jpg",
  catLiving: "/sites/beetlepro/images/92kTF0osgBh0Z2hY7Rd83oSm-b0d4fab51f.jpg",
  catDining: "/sites/beetlepro/images/ZcIXTt6UsGiJWTQz6Qb15Qhk-d3a28f03b5.jpg",
  catBedroom: "/sites/beetlepro/images/Snz07ll3bfZOHYIJt0onaOTS-50f900e534.jpg",
  catLighting: "/sites/beetlepro/images/UHh0JvzgqRiuTGLRa2RLAP54-9299c64eee.jpg",
  catStorage: "/sites/beetlepro/images/NaYCCC7QpbXTH8aOC8Q9icMb-2c75a3a8fe.jpg",
  catDecor: "/sites/beetlepro/images/gsrisxZ49YJlZV8eRjJpGr14-43b70cefa2.jpg",
};

export const SERVICES: ServicePillar[] = [
  {
    id: "bespoke",
    title: "BESPOKE FURNITURE & DESIGN STUDIO",
    description:
      "At Furnituno, we specialize in crafting exclusive, made-to-order furniture that blends luxury with functionality. Our design studio ensures every piece reflects your unique vision with superior craftsmanship.",
    icon: "bespoke",
  },
  {
    id: "sourcing",
    title: "INTERNATIONAL SOURCING",
    description:
      "Bringing the world’s finest furniture to your doorstep, we source premium designs from Italy, Turkey, Bali, Vietnam, and China—curating unparalleled quality and style.",
    icon: "sourcing",
  },
  {
    id: "interior",
    title: "INTERIOR DESIGN & STYLING SERVICES",
    description:
      "We create thoughtfully designed interiors that balance aesthetics and functionality, turning spaces into elegant, personalized experiences tailored to your lifestyle.",
    icon: "interior",
  },
  {
    id: "turnkey",
    title: "TURNKEY SOLUTIONS & CO-ORDINATION",
    description:
      "From concept to completion, our expert team manages everything seamlessly—ensuring a hassle-free transformation of your space with precision, quality, and efficiency.",
    icon: "turnkey",
  },
];

export const CATEGORIES: CategoryMeta[] = [
  {
    slug: "sofa",
    route: "/sofa",
    name: "Sofa",
    tagline: "Elegant Comfort",
    description:
      "From sleek straight designs to spacious modular arrangements, our bespoke sofas are crafted for luxury and comfort.",
    image: IMG.catLiving,
    group: "Lounge & Living",
    featuredOnHome: true,
  },
  {
    slug: "dining",
    route: "/dining",
    name: "Dining",
    tagline: "Sophisticated Gatherings",
    description:
      "Elevate your dining experience with our exquisite tables, blending timeless craftsmanship with modern elegance.",
    image: IMG.catDining,
    group: "Tables & Chairs",
    featuredOnHome: true,
  },
  {
    slug: "beds",
    route: "/beds",
    name: "Beds",
    tagline: "Luxury & Relaxation",
    description:
      "Experience luxury and comfort with our bespoke beds, crafted for restful sleep and elegant aesthetics.",
    image: IMG.catBedroom,
    group: "Bedroom Furniture",
    featuredOnHome: true,
  },
  {
    slug: "armchairs",
    route: "/armchairs",
    name: "Armchairs",
    tagline: "Style & Comfort",
    description:
      "A perfect blend of style and comfort, our armchairs are designed to elevate any space with their luxurious aesthetics.",
    image: IMG.armchairHover,
    group: "Lounge & Living",
    featuredOnHome: true,
  },
  {
    slug: "coffee-tables",
    route: "/coffee-tables",
    name: "Coffee Tables",
    tagline: "Living Centerpieces",
    description:
      "Designed to be the centerpiece of any living space, our coffee tables combine elegance and functionality.",
    image: IMG.catStorage,
    group: "Tables & Chairs",
    featuredOnHome: true,
  },
  {
    slug: "consoles",
    route: "/consoles",
    name: "Consoles",
    tagline: "Timeless Design",
    description:
      "A perfect blend of style and function, our consoles add sophistication to any space with their timeless design.",
    image: IMG.catDecor,
    group: "Tables & Chairs",
    featuredOnHome: true,
  },
  {
    slug: "chairs",
    route: "/chairs",
    name: "Chairs",
    tagline: "Refined Dining Seating",
    description:
      "Designed for comfort, our dining chairs perfectly complement any table, offering a refined touch to your dining experience.",
    image: IMG.chairHover,
    group: "Tables & Chairs",
  },
  {
    slug: "loungers",
    route: "/loungers",
    name: "Loungers",
    tagline: "Ultimate Relaxation",
    description:
      "Unwind in style with our bespoke loungers, designed for ultimate relaxation and timeless elegance.",
    image: IMG.sofaHover,
    group: "Lounge & Living",
  },
  {
    slug: "puffy",
    route: "/puffy",
    name: "Ottoman & Puffy",
    tagline: "Soft & Versatile",
    description:
      "Soft, stylish, and versatile—our puffy seating adds a touch of elegance while offering comfort for any space.",
    image: IMG.poufHover,
    group: "Lounge & Living",
  },
  {
    slug: "rocking-chairs",
    route: "/rocking-chairs",
    name: "Rocking Chairs",
    tagline: "Soothing Craft",
    description:
      "Blending timeless comfort with modern craftsmanship, our rocking chairs provide a soothing and stylish addition to any space.",
    image: IMG.catLighting,
    group: "Lounge & Living",
  },
  {
    slug: "recliners",
    route: "/collections?category=recliners",
    name: "Recliners",
    tagline: "Custom Comfort",
    description: "Tailored reclining seating crafted for residential lounges and private media rooms.",
    image: IMG.sofaHover,
    group: "More",
  },
  {
    slug: "book-shelves",
    route: "/collections?category=book-shelves",
    name: "Book Shelves",
    tagline: "Architectural Storage",
    description: "Custom shelving systems in solid timber and fine veneers.",
    image: IMG.shelfHover,
    group: "More",
  },
  {
    slug: "bar-chair",
    route: "/collections?category=bar-chair",
    name: "Bar Chair",
    tagline: "Hospitality & Counter",
    description: "Sculpted bar and counter seating for residential kitchens and hospitality spaces.",
    image: IMG.stoolHover,
    group: "More",
  },
  {
    slug: "kids",
    route: "/collections?category=kids",
    name: "Kids",
    tagline: "Thoughtful Youth Spaces",
    description: "Made-to-order bedroom and study furniture tailored for younger spaces.",
    image: IMG.nightstandHover,
    group: "More",
  },
  {
    slug: "sofa-cum-bed",
    route: "/collections?category=sofa-cum-bed",
    name: "Sofa Cum Bed",
    tagline: "Dual-Purpose Living",
    description: "Convertible lounge seating crafted for modern apartments and guest rooms.",
    image: IMG.bedHover,
    group: "Bedroom Furniture",
  },
  {
    slug: "bench",
    route: "/collections?category=bench",
    name: "Bench",
    tagline: "Entry & Dining Seating",
    description: "Upholstered and solid-wood benches tailored to your dimensions.",
    image: IMG.cabinetHover,
    group: "Tables & Chairs",
  },
  {
    slug: "lamps",
    route: "/collections?category=lamps",
    name: "Lamps",
    tagline: "Ambient Lighting",
    description: "Statement lighting curated for living, dining, and hospitality interiors.",
    image: IMG.pendantHover,
    group: "More",
  },
];

const DEFAULT_SWATCHES: ProductSwatch[] = [
  { name: "Ivory Bouclé", color: "#EFECE6" },
  { name: "Warm Walnut", color: "#6E5038" },
  { name: "Charcoal Weave", color: "#363330" },
];

type RawProductDef = [
  name: string,
  category: string,
  categorySlug: string,
  studio: string,
  hover: string,
  badge?: ProductItem["badge"],
  featuredHome?: boolean,
  freshPick?: boolean,
  aboutOverride?: string,
];

function slugify(input: string): string {
  return input
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

const RAW_PRODUCTS: RawProductDef[] = [
  // Sofa (from content.md 3.4)
  ["The 57 Sofa", "Sofa", "sofa", IMG.sofaStudio, IMG.sofaHover, "Signature", true],
  ["The Baker Sofa", "Sofa", "sofa", IMG.sofaStudio, IMG.catLiving, "Bespoke"],
  ["Parka", "Sofa", "sofa", IMG.sofaStudio, IMG.sofaHover, "Imported", false, true],
  ["Bamboo", "Sofa", "sofa", IMG.sofaStudio, IMG.catLiving],
  ["Como", "Sofa", "sofa", IMG.sofaStudio, IMG.sofaHover],
  ["Itineraire", "Sofa", "sofa", IMG.sofaStudio, IMG.catLiving],
  ["Klem", "Sofa", "sofa", IMG.sofaStudio, IMG.sofaHover],
  ["Allure", "Sofa", "sofa", IMG.sofaStudio, IMG.catLiving],
  ["Allure Wood", "Sofa", "sofa", IMG.sofaStudio, IMG.sofaHover],
  ["A-Propos", "Sofa", "sofa", IMG.sofaStudio, IMG.catLiving],
  ["Aston Villa Figure", "Sofa", "sofa", IMG.sofaStudio, IMG.sofaHover],
  ["Beliani Mariferd", "Sofa", "sofa", IMG.sofaStudio, IMG.catLiving],
  ["Fly SC3", "Sofa", "sofa", IMG.sofaStudio, IMG.sofaHover],
  ["Fox Xanax", "Sofa", "sofa", IMG.sofaStudio, IMG.catLiving],
  ["Havana Kanape", "Sofa", "sofa", IMG.sofaStudio, IMG.sofaHover],
  ["Orbis", "Sofa", "sofa", IMG.sofaStudio, IMG.catLiving],
  ["Camaleonda", "Sofa", "sofa", IMG.sofaStudio, IMG.sofaHover, "Bespoke"],
  ["Chester One", "Sofa", "sofa", IMG.sofaStudio, IMG.catLiving],
  ["Alba Corner", "Sofa", "sofa", IMG.sofaStudio, IMG.sofaHover],
  ["Elegant Corner", "Sofa", "sofa", IMG.sofaStudio, IMG.catLiving],
  ["Play Corner", "Sofa", "sofa", IMG.sofaStudio, IMG.sofaHover],
  ["Quatro", "Sofa", "sofa", IMG.sofaStudio, IMG.catLiving],
  ["Natura", "Sofa", "sofa", IMG.sofaStudio, IMG.sofaHover],

  // Armchairs (from content.md 3.7)
  [
    "Eden Rock",
    "Armchairs",
    "armchairs",
    IMG.armchairStudio,
    IMG.armchairHover,
    "Signature",
    true,
    false,
    "Featured vertical design of the Eden Rock collection — crafted to anchor living rooms, hospitality suites, and bespoke residential lounges.",
  ],
  ["Laguna", "Armchairs", "armchairs", IMG.armchairStudio, IMG.armchairHover, "Bespoke", false, true],
  ["Walrus", "Armchairs", "armchairs", IMG.armchairStudio, IMG.catLiving],
  ["Scarlett", "Armchairs", "armchairs", IMG.armchairStudio, IMG.armchairHover],
  ["Leibal", "Armchairs", "armchairs", IMG.armchairStudio, IMG.catLiving],
  ["Da La Espada", "Armchairs", "armchairs", IMG.armchairStudio, IMG.armchairHover],
  ["Cradle", "Armchairs", "armchairs", IMG.armchairStudio, IMG.catLiving],
  ["Chassis", "Armchairs", "armchairs", IMG.armchairStudio, IMG.armchairHover],
  ["Clark", "Armchairs", "armchairs", IMG.armchairStudio, IMG.catLiving],
  ["Jay Lounge", "Armchairs", "armchairs", IMG.armchairStudio, IMG.armchairHover],
  ["Artemis", "Armchairs", "armchairs", IMG.armchairStudio, IMG.catLiving],
  ["Bolster Profile Chair", "Armchairs", "armchairs", IMG.armchairStudio, IMG.armchairHover],
  ["2019", "Armchairs", "armchairs", IMG.armchairStudio, IMG.catLiving],
  ["ÅHUS B30", "Armchairs", "armchairs", IMG.armchairStudio, IMG.armchairHover],
  ["Azores Armless Lounge", "Armchairs", "armchairs", IMG.armchairStudio, IMG.catLiving],
  ["Baxter Greta Chair", "Armchairs", "armchairs", IMG.armchairStudio, IMG.armchairHover],
  ["Boboli", "Armchairs", "armchairs", IMG.armchairStudio, IMG.catLiving],
  ["Boborelax Lounge", "Armchairs", "armchairs", IMG.armchairStudio, IMG.armchairHover],
  ["Bold Lounge Chair", "Armchairs", "armchairs", IMG.armchairStudio, IMG.catLiving],
  ["Evelyn", "Armchairs", "armchairs", IMG.armchairStudio, IMG.armchairHover],
  ["Five to Nine Daybed", "Armchairs", "armchairs", IMG.armchairStudio, IMG.catLiving],
  ["Fort Lounge Chair", "Armchairs", "armchairs", IMG.armchairStudio, IMG.armchairHover],
  ["Harrison", "Armchairs", "armchairs", IMG.armchairStudio, IMG.catLiving],
  ["Hubba", "Armchairs", "armchairs", IMG.armchairStudio, IMG.armchairHover],
  ["Jade Senior", "Armchairs", "armchairs", IMG.armchairStudio, IMG.catLiving],
  ["Joy", "Armchairs", "armchairs", IMG.armchairStudio, IMG.armchairHover],
  ["Litho Slipper", "Armchairs", "armchairs", IMG.armchairStudio, IMG.catLiving],
  ["Little Petra High", "Armchairs", "armchairs", IMG.armchairStudio, IMG.armchairHover],
  ["Lucky", "Armchairs", "armchairs", IMG.armchairStudio, IMG.catLiving],
  ["Mela Lounge", "Armchairs", "armchairs", IMG.armchairStudio, IMG.armchairHover],
  ["MonoSlipper", "Armchairs", "armchairs", IMG.armchairStudio, IMG.catLiving],
  ["Nora", "Armchairs", "armchairs", IMG.armchairStudio, IMG.armchairHover],
  ["Octane", "Armchairs", "armchairs", IMG.armchairStudio, IMG.catLiving],
  ["Obris", "Armchairs", "armchairs", IMG.armchairStudio, IMG.armchairHover],
  ["ORR", "Armchairs", "armchairs", IMG.armchairStudio, IMG.catLiving],
  ["Oze Daybed", "Armchairs", "armchairs", IMG.armchairStudio, IMG.armchairHover],
  ["Suzenne Lounge Chair", "Armchairs", "armchairs", IMG.armchairStudio, IMG.catLiving],
  ["Times Lounge", "Armchairs", "armchairs", IMG.armchairStudio, IMG.armchairHover],
  ["Vanno Line", "Armchairs", "armchairs", IMG.armchairStudio, IMG.catLiving],
  ["Whisky Chair", "Armchairs", "armchairs", IMG.armchairStudio, IMG.armchairHover],
  ["Archibald Gran Comfort Ottoman", "Armchairs", "armchairs", IMG.armchairStudio, IMG.catLiving],
  ["Ginger Ale", "Armchairs", "armchairs", IMG.armchairStudio, IMG.armchairHover],
  ["Oxford", "Armchairs", "armchairs", IMG.armchairStudio, IMG.catLiving],
  ["Kome chair", "Armchairs", "armchairs", IMG.armchairStudio, IMG.armchairHover],
  ["Quatro chair", "Armchairs", "armchairs", IMG.armchairStudio, IMG.catLiving],
  ["ERA", "Armchairs", "armchairs", IMG.armchairStudio, IMG.armchairHover],

  // Dining (from content.md 3.5)
  ["Tami", "Dining", "dining", IMG.diningStudio, IMG.diningHover, "Signature", true],
  ["Litho", "Dining", "dining", IMG.diningStudio, IMG.catDining, "Imported", false, true],
  ["Nin", "Dining", "dining", IMG.diningStudio, IMG.diningHover],
  ["Pearl", "Dining", "dining", IMG.diningStudio, IMG.catDining],
  ["Romanso", "Dining", "dining", IMG.diningStudio, IMG.diningHover],
  ["Asymmetric", "Dining", "dining", IMG.diningStudio, IMG.catDining],
  ["Grid Coffee Table", "Dining", "dining", IMG.diningStudio, IMG.diningHover],
  ["Lakri", "Dining", "dining", IMG.diningStudio, IMG.catDining],
  ["Mesa Dua", "Dining", "dining", IMG.diningStudio, IMG.diningHover],
  ["Mewoma", "Dining", "dining", IMG.diningStudio, IMG.catDining],
  ["Nabucco", "Dining", "dining", IMG.diningStudio, IMG.diningHover],
  ["Pivot", "Dining", "dining", IMG.diningStudio, IMG.catDining],
  ["Bolero Ravel", "Dining", "dining", IMG.diningStudio, IMG.diningHover],
  ["Gordon", "Dining", "dining", IMG.diningStudio, IMG.catDining],
  ["Jane", "Dining", "dining", IMG.diningStudio, IMG.diningHover],
  ["Jobs Meeting Table", "Dining", "dining", IMG.diningStudio, IMG.catDining],
  ["Kirk", "Dining", "dining", IMG.diningStudio, IMG.diningHover],

  // Chairs (from content.md 3.6)
  ["Ray", "Chairs", "chairs", IMG.chairStudio, IMG.chairHover, "Bespoke", true],
  ["Collinet", "Chairs", "chairs", IMG.chairStudio, IMG.chairHover, "Imported", false, true],
  ["Elanta", "Chairs", "chairs", IMG.chairStudio, IMG.catDining],
  ["Berlin", "Chairs", "chairs", IMG.chairStudio, IMG.chairHover],
  ["Circle", "Chairs", "chairs", IMG.chairStudio, IMG.catDining],
  ["Arches", "Chairs", "chairs", IMG.chairStudio, IMG.chairHover],
  ["46 Chair", "Chairs", "chairs", IMG.chairStudio, IMG.catDining],
  ["Stig", "Chairs", "chairs", IMG.chairStudio, IMG.chairHover],
  ["Artisan Lounge", "Chairs", "chairs", IMG.chairStudio, IMG.catDining],
  ["Fin", "Chairs", "chairs", IMG.chairStudio, IMG.chairHover],
  ["Nila", "Chairs", "chairs", IMG.chairStudio, IMG.catDining],
  ["Tesa", "Chairs", "chairs", IMG.chairStudio, IMG.chairHover],
  ["Artisan Ging", "Chairs", "chairs", IMG.chairStudio, IMG.catDining],
  ["Isadora", "Chairs", "chairs", IMG.chairStudio, IMG.chairHover],
  ["Molly", "Chairs", "chairs", IMG.chairStudio, IMG.catDining],
  ["Petra", "Chairs", "chairs", IMG.chairStudio, IMG.chairHover],

  // Rocking Chairs (from content.md 3.8)
  ["Khali", "Rocking Chairs", "rocking-chairs", IMG.stoolStudio, IMG.stoolHover, "Bespoke"],
  ["Moebius", "Rocking Chairs", "rocking-chairs", IMG.stoolStudio, IMG.catLiving],
  ["Martha", "Rocking Chairs", "rocking-chairs", IMG.stoolStudio, IMG.stoolHover],

  // Coffee Tables (from content.md 3.9)
  ["Track", "Coffee Tables", "coffee-tables", IMG.sculptedTableStudio, IMG.sculptedTableHover, "Signature", true],
  ["Ore", "Coffee Tables", "coffee-tables", IMG.sideTableStudio, IMG.sideTableHover, "Custom", false, true],
  ["Quintet", "Coffee Tables", "coffee-tables", IMG.sculptedTableStudio, IMG.sculptedTableHover],
  ["Forte", "Coffee Tables", "coffee-tables", IMG.sideTableStudio, IMG.sideTableHover],
  ["Melody", "Coffee Tables", "coffee-tables", IMG.sculptedTableStudio, IMG.sculptedTableHover],
  ["Sinya", "Coffee Tables", "coffee-tables", IMG.sideTableStudio, IMG.sideTableHover],
  ["Palette", "Coffee Tables", "coffee-tables", IMG.sculptedTableStudio, IMG.sculptedTableHover],
  ["Nicola", "Coffee Tables", "coffee-tables", IMG.sideTableStudio, IMG.sideTableHover],
  ["Nenuphar", "Coffee Tables", "coffee-tables", IMG.sculptedTableStudio, IMG.sculptedTableHover],
  ["Povison", "Coffee Tables", "coffee-tables", IMG.sideTableStudio, IMG.sideTableHover],
  ["Ritz", "Coffee Tables", "coffee-tables", IMG.sculptedTableStudio, IMG.sculptedTableHover],
  ["PARIS PANAME", "Coffee Tables", "coffee-tables", IMG.sideTableStudio, IMG.sideTableHover],
  ["Strophe", "Coffee Tables", "coffee-tables", IMG.sculptedTableStudio, IMG.sculptedTableHover],
  ["ORA", "Coffee Tables", "coffee-tables", IMG.sideTableStudio, IMG.sideTableHover],
  ["IBO", "Coffee Tables", "coffee-tables", IMG.sculptedTableStudio, IMG.sculptedTableHover],
  ["Marlon", "Coffee Tables", "coffee-tables", IMG.sideTableStudio, IMG.sideTableHover],
  ["Duo Low", "Coffee Tables", "coffee-tables", IMG.sculptedTableStudio, IMG.sculptedTableHover],
  ["Bottle", "Coffee Tables", "coffee-tables", IMG.sideTableStudio, IMG.sideTableHover],
  ["Mokka", "Coffee Tables", "coffee-tables", IMG.sculptedTableStudio, IMG.sculptedTableHover],
  ["Astral", "Coffee Tables", "coffee-tables", IMG.sideTableStudio, IMG.sideTableHover],
  ["Torino", "Coffee Tables", "coffee-tables", IMG.sculptedTableStudio, IMG.sculptedTableHover],

  // Beds (from content.md 3.10)
  ["Nara", "Beds", "beds", IMG.bedStudio, IMG.bedHover, "Signature", true],
  ["Dallas", "Beds", "beds", IMG.bedStudio, IMG.catBedroom, "Bespoke", false, true],
  ["Sophie", "Beds", "beds", IMG.bedStudio, IMG.bedHover],
  ["Carlton", "Beds", "beds", IMG.bedStudio, IMG.catBedroom],
  ["Suite", "Beds", "beds", IMG.bedStudio, IMG.bedHover],
  ["Leonardo", "Beds", "beds", IMG.bedStudio, IMG.catBedroom],
  ["Bubble", "Beds", "beds", IMG.bedStudio, IMG.bedHover],
  ["Grand Hotel", "Beds", "beds", IMG.bedStudio, IMG.catBedroom],
  ["Aurore", "Beds", "beds", IMG.bedStudio, IMG.bedHover],
  ["Baxter Couch", "Beds", "beds", IMG.bedStudio, IMG.catBedroom],
  ["Baxter So Soft", "Beds", "beds", IMG.bedStudio, IMG.bedHover],
  ["Blissfully Ever After", "Beds", "beds", IMG.bedStudio, IMG.catBedroom],
  ["Grand Nepoleon", "Beds", "beds", IMG.bedStudio, IMG.bedHover],
  ["Lola Darling", "Beds", "beds", IMG.bedStudio, IMG.catBedroom],
  ["Marty", "Beds", "beds", IMG.bedStudio, IMG.bedHover],
  ["Milky Way", "Beds", "beds", IMG.bedStudio, IMG.catBedroom],
  ["PARESSE", "Beds", "beds", IMG.bedStudio, IMG.bedHover],
  ["Tender", "Beds", "beds", IMG.bedStudio, IMG.catBedroom],
  ["Walnut Grove", "Beds", "beds", IMG.bedStudio, IMG.bedHover],
  ["Archibald", "Beds", "beds", IMG.bedStudio, IMG.catBedroom],
  ["Barlow", "Beds", "beds", IMG.bedStudio, IMG.bedHover],
  ["Volare", "Beds", "beds", IMG.bedStudio, IMG.catBedroom],
  ["Volare Due", "Beds", "beds", IMG.bedStudio, IMG.bedHover],
  ["Mamy Blue", "Beds", "beds", IMG.bedStudio, IMG.catBedroom],
  ["Capella", "Beds", "beds", IMG.bedStudio, IMG.bedHover],
  ["Bretagne", "Beds", "beds", IMG.bedStudio, IMG.catBedroom],
  ["Scott", "Beds", "beds", IMG.bedStudio, IMG.bedHover],
  ["Ziggy Baldacchino", "Beds", "beds", IMG.bedStudio, IMG.catBedroom],
  ["Resim", "Beds", "beds", IMG.bedStudio, IMG.bedHover],
  ["Neo Grande", "Beds", "beds", IMG.bedStudio, IMG.catBedroom],
  ["Live Edge", "Beds", "beds", IMG.bedStudio, IMG.bedHover],
  ["Meridian Sanctuary", "Beds", "beds", IMG.bedStudio, IMG.catBedroom],

  // Consoles (from content.md 3.11)
  ["Arya", "Consoles", "consoles", IMG.consoleStudio, IMG.consoleHover, "Signature", true],
  ["Merto", "Consoles", "consoles", IMG.cabinetStudio, IMG.cabinetHover, "Custom", false, true],
  ["Speed Up", "Consoles", "consoles", IMG.consoleStudio, IMG.consoleHover],
  ["Palis", "Consoles", "consoles", IMG.cabinetStudio, IMG.cabinetHover],
  ["Bermuda", "Consoles", "consoles", IMG.consoleStudio, IMG.consoleHover],
  ["Holly", "Consoles", "consoles", IMG.cabinetStudio, IMG.cabinetHover],
  ["Komoda", "Consoles", "consoles", IMG.consoleStudio, IMG.consoleHover],
  ["Lester", "Consoles", "consoles", IMG.cabinetStudio, IMG.cabinetHover],
  ["Chubby", "Consoles", "consoles", IMG.consoleStudio, IMG.consoleHover],
  ["Shark", "Consoles", "consoles", IMG.cabinetStudio, IMG.cabinetHover],
  ["MCQueen Low Chest", "Consoles", "consoles", IMG.consoleStudio, IMG.consoleHover],
  ["Sideboard", "Consoles", "consoles", IMG.cabinetStudio, IMG.cabinetHover],
  ["Wooden Cabinet", "Consoles", "consoles", IMG.consoleStudio, IMG.consoleHover],
  ["Trilogy Buffet", "Consoles", "consoles", IMG.cabinetStudio, IMG.cabinetHover],
  ["Cube Desk", "Consoles", "consoles", IMG.consoleStudio, IMG.consoleHover],
  ["Fidelio", "Consoles", "consoles", IMG.cabinetStudio, IMG.cabinetHover],
  ["Fidelio Low", "Consoles", "consoles", IMG.consoleStudio, IMG.consoleHover],
  ["Trust Regular Desk", "Consoles", "consoles", IMG.cabinetStudio, IMG.cabinetHover],
  ["Trust Small Desk", "Consoles", "consoles", IMG.consoleStudio, IMG.consoleHover],

  // Loungers (from content.md 3.12)
  ["Rico Divan", "Loungers", "loungers", IMG.nightstandStudio, IMG.nightstandHover, "Bespoke", true],
  ["Reece", "Loungers", "loungers", IMG.sofaStudio, IMG.sofaHover],
  ["Grid", "Loungers", "loungers", IMG.nightstandStudio, IMG.nightstandHover],
  ["Bon Ton", "Loungers", "loungers", IMG.sofaStudio, IMG.sofaHover],
  ["Lilypad", "Loungers", "loungers", IMG.nightstandStudio, IMG.nightstandHover],
  ["Torres", "Loungers", "loungers", IMG.sofaStudio, IMG.sofaHover],
  ["Epoq", "Loungers", "loungers", IMG.nightstandStudio, IMG.nightstandHover],
  ["Lepli", "Loungers", "loungers", IMG.sofaStudio, IMG.sofaHover],
  ["Brera", "Loungers", "loungers", IMG.nightstandStudio, IMG.nightstandHover],
  ["Boborelax", "Loungers", "loungers", IMG.sofaStudio, IMG.sofaHover],
  ["Dormeuse", "Loungers", "loungers", IMG.nightstandStudio, IMG.nightstandHover],
  ["Fabric Chaise", "Loungers", "loungers", IMG.sofaStudio, IMG.sofaHover],
  ["Adley Pouf", "Loungers", "loungers", IMG.poufStudio, IMG.poufHover],
  ["Bay Lounge Foster", "Loungers", "loungers", IMG.sofaStudio, IMG.sofaHover],

  // Puffy (from content.md 3.13)
  ["Smurf", "Ottoman & Puffy", "puffy", IMG.poufStudio, IMG.poufHover, "Custom", false, true],
  ["Duo Bench", "Ottoman & Puffy", "puffy", IMG.poufStudio, IMG.poufHover],
  ["Alfa Makeup", "Ottoman & Puffy", "puffy", IMG.poufStudio, IMG.poufHover],
  ["Fox lagom", "Ottoman & Puffy", "puffy", IMG.poufStudio, IMG.poufHover],
  ["Ruru", "Ottoman & Puffy", "puffy", IMG.poufStudio, IMG.poufHover],
  ["T&T", "Ottoman & Puffy", "puffy", IMG.poufStudio, IMG.poufHover],
  ["Gaof", "Ottoman & Puffy", "puffy", IMG.poufStudio, IMG.poufHover],
  ["Adriana Hoyos", "Ottoman & Puffy", "puffy", IMG.poufStudio, IMG.poufHover],
  ["Delfin", "Ottoman & Puffy", "puffy", IMG.poufStudio, IMG.poufHover],
  ["Mio", "Ottoman & Puffy", "puffy", IMG.poufStudio, IMG.poufHover],
  ["Steve", "Ottoman & Puffy", "puffy", IMG.poufStudio, IMG.poufHover],
  ["Tenere", "Ottoman & Puffy", "puffy", IMG.poufStudio, IMG.poufHover],
  ["Adley", "Ottoman & Puffy", "puffy", IMG.poufStudio, IMG.poufHover],
  ["Wam", "Ottoman & Puffy", "puffy", IMG.poufStudio, IMG.poufHover],
  ["Rollins", "Ottoman & Puffy", "puffy", IMG.poufStudio, IMG.poufHover],
  ["Squash", "Ottoman & Puffy", "puffy", IMG.poufStudio, IMG.poufHover],

  // Additional menu categories from content.md
  ["Lamps Collection", "Lamps", "lamps", IMG.pendantStudio, IMG.pendantHover, "Imported"],
  ["Atelier Book Shelf", "Book Shelves", "book-shelves", IMG.shelfStudio, IMG.shelfHover, "Bespoke"],
  ["Studio Bar Chair", "Bar Chair", "bar-chair", IMG.stoolStudio, IMG.stoolHover, "Custom"],
  ["Curated Decor Accents", "Decor", "decor", IMG.vaseStudio, IMG.vaseHover],
];

const CATEGORY_DESCRIPTIONS: Record<string, string> = {
  sofa: "From sleek straight designs to spacious modular arrangements, our bespoke sofas are crafted for luxury and comfort.",
  dining: "Elevate your dining experience with our exquisite tables, blending timeless craftsmanship with modern elegance.",
  chairs: "Designed for comfort, our dining chairs perfectly complement any table, offering a refined touch to your dining experience.",
  armchairs: "A perfect blend of style and comfort, our armchairs are designed to elevate any space with their luxurious aesthetics.",
  "rocking-chairs": "Blending timeless comfort with modern craftsmanship, our rocking chairs provide a soothing and stylish addition to any space.",
  "coffee-tables": "Designed to be the centerpiece of any living space, our coffee tables combine elegance and functionality.",
  beds: "Experience luxury and comfort with our bespoke beds, crafted for restful sleep and elegant aesthetics.",
  consoles: "A perfect blend of style and function, our consoles add sophistication to any space with their timeless design.",
  loungers: "Unwind in style with our bespoke loungers, designed for ultimate relaxation and timeless elegance.",
  puffy: "Soft, stylish, and versatile—our puffy seating adds a touch of elegance while offering comfort for any space.",
};

const usedSlugs = new Set<string>();
export const PRODUCTS: ProductItem[] = RAW_PRODUCTS.map(
  ([name, category, categorySlug, studio, hover, badge, featuredHome, freshPick, aboutOverride]) => {
    let slug = slugify(name);
    if (usedSlugs.has(slug)) {
      slug = `${slug}-${categorySlug}`;
    }
    usedSlugs.add(slug);
    const shortDesc =
      CATEGORY_DESCRIPTIONS[categorySlug] ??
      "Crafted to order with customizable materials, finishes, and dimensions for residential and hospitality interiors.";

    return {
      slug,
      name,
      category,
      categorySlug,
      badge,
      shortDescription: shortDesc,
      about:
        aboutOverride ??
        `${name} is part of Furnituno’s curated ${category} collection, combining Indian artisanal craftsmanship with global design sensibilities. Dimensions, materials, and finishes can be customized to suit residential homes, hotels, and commercial spaces.`,
      materials:
        "Customizable timber frames, artisanal veneers, natural upholstery fabrics, and curated international finishes selected to your project specification.",
      craftsmanship:
        "Built on the legacy of Maruti Furniture (established 1981) and Furnituno’s Anand studio, combining precision joinery with hand-finished detailing.",
      sourcing:
        "Available as Indian-made bespoke furniture or factory-direct international sourcing from trusted partners in Italy, Turkey, Bali, Vietnam, and China.",
      origin: "Anand, Gujarat & Global Partner Workshops",
      customization: "Custom dimensions, materials & finishes available",
      studioImage: studio,
      hoverImage: hover,
      gallery: [studio, hover, HERO_ASSETS.atelierLeft, HERO_ASSETS.atelierRight],
      swatches: DEFAULT_SWATCHES,
      featuredHome,
      freshPick,
    };
  }
);

export const ROOM_HOTSPOTS: RoomHotspot[] = [
  {
    id: "hs-lamps",
    productSlug: "lamps-collection",
    title: "Lamps Collection",
    category: "Lamps",
    xPct: 22,
    yPct: 33,
    cardPosition: "below",
  },
  {
    id: "hs-decor",
    productSlug: "curated-decor-accents",
    title: "Curated Decor Accents",
    category: "Decor",
    xPct: 44,
    yPct: 33,
    cardPosition: "below",
  },
  {
    id: "hs-sofa",
    productSlug: "the-57-sofa",
    title: "The 57 Sofa",
    category: "Sofa",
    xPct: 38,
    yPct: 67,
    cardPosition: "below",
  },
  {
    id: "hs-coffee",
    productSlug: "track",
    title: "Track",
    category: "Coffee Tables",
    xPct: 70,
    yPct: 56,
    cardPosition: "left",
  },
  {
    id: "hs-console",
    productSlug: "arya",
    title: "Arya",
    category: "Consoles",
    xPct: 70,
    yPct: 75,
    cardPosition: "left",
  },
  {
    id: "hs-armchair",
    productSlug: "eden-rock",
    title: "Eden Rock",
    category: "Armchairs",
    xPct: 84,
    yPct: 72,
    cardPosition: "left",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    slug: "kavisha-panorama",
    title: "Kavisha Panorama",
    location: "Shela, Ahmedabad",
    scope: "Residential bespoke furniture & styling",
    image: IMG.catLiving,
    featuredOnHome: true,
  },
  {
    slug: "courtyard-villa",
    title: "Courtyard Villa",
    location: "Ahmedabad",
    scope: "Turnkey villa furniture & international sourcing",
    image: HERO_ASSETS.showroom,
    featuredOnHome: true,
  },
  {
    slug: "adx-residence",
    title: "ADX Residence",
    location: "VVN, Anand",
    scope: "Custom residential interiors & living collection",
    image: HERO_ASSETS.atelierLeft,
    featuredOnHome: true,
  },
  {
    slug: "applewoods-villa",
    title: "Applewoods Villa",
    location: "Shela, Ahmedabad",
    scope: "Bespoke living, dining & bedroom furniture",
    image: IMG.catDining,
    featuredOnHome: true,
  },
  {
    slug: "k-j-residency",
    title: "K. J. Residency",
    location: "Paldi, Ahmedabad",
    scope: "Custom-made furniture & space coordination",
    image: IMG.catBedroom,
    featuredOnHome: true,
  },
  {
    slug: "hedonfit-studio",
    title: "Hedonfit Studio",
    location: "Bopal - Ambli, Ahmedabad",
    scope: "Commercial & studio furniture solutions",
    image: IMG.catStorage,
    featuredOnHome: true,
  },
  {
    slug: "top-urban-design-projects",
    title: "Top Urban Design Projects",
    location: "Ahmedabad",
    scope: "Architectural collaboration & custom pieces",
    image: HERO_ASSETS.promoSofas,
  },
  {
    slug: "adx-villa",
    title: "ADX Villa",
    location: "VVN, Anand",
    scope: "Complete residential furniture curation",
    image: HERO_ASSETS.promoDining,
  },
  {
    slug: "the-open-shut-house",
    title: "The Open-Shut house",
    location: "A. V. Road, Anand",
    scope: "Bespoke woodwork & curated seating",
    image: HERO_ASSETS.aboutRoom,
  },
  {
    slug: "tc-boutique",
    title: "TC Boutique",
    location: "Applewoods Villa",
    scope: "Boutique interior styling & custom fixtures",
    image: IMG.catLighting,
  },
  {
    slug: "vinyas-exhibition-2025",
    title: "Vinyas Exhibition 2025",
    location: "Anand",
    scope: "Exhibition showcase & signature designs",
    image: IMG.catDecor,
  },
  {
    slug: "aarambh",
    title: "Aarambh",
    location: "Anand",
    scope: "Custom furniture & turnkey execution",
    image: HERO_ASSETS.atelierRight,
  },
];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: "the-art-of-mixing-patterns",
    date: "July 1, 2023",
    category: "Ideas & Advice",
    title: "The Art of Mixing Patterns: A Guide to Perfectly Layered Interiors",
    excerpt:
      "Balance scale, texture, and palette when pairing upholstery, cushions, and wood grain across living spaces.",
    image: "/sites/beetlepro/images/o0IgMC3SDzRcgicmoO0S2OMs-88e3ab8e20.jpg",
    readTime: "5 min read",
    paragraphs: [
      {
        body: "Layering patterns and natural textures brings warmth and visual depth to custom interiors without overwhelming the architecture of a room.",
      },
      {
        heading: "Start with a unified base",
        body: "Anchor the room with a calm neutral sofa or solid wood dining table, then introduce subtle weaves, bouclé cushions, and accent armchairs in complementary tones.",
      },
    ],
  },
  {
    slug: "from-drab-to-fab",
    date: "July 14, 2023",
    category: "Inspiration",
    title: "From Drab to Fab: Transforming Your Home with a Fresh Coat of Paint",
    excerpt:
      "How warm wall tones frame bespoke furniture, timber finishes, and statement lighting.",
    image: "/sites/beetlepro/images/623AQx5oRWQF95GDjtS4gnI1-ae8591c2bb.jpg",
    readTime: "4 min read",
    paragraphs: [
      {
        body: "Wall color sets the stage for every piece of furniture in the room—helping warm timber tones and sculptural silhouettes stand out naturally.",
      },
    ],
  },
  {
    slug: "small-space-big-style",
    date: "July 15, 2023",
    category: "Ideas & Advice",
    title: "Small Space, Big Style: Maximizing Design in Cozy Apartments",
    excerpt:
      "Tailored proportions, dual-purpose silhouettes, and open sightlines for contemporary urban apartments.",
    image: "/sites/beetlepro/images/HOW0dVaKytiLXWMa2ABE7xDH-386b3f65ca.jpg",
    readTime: "4 min read",
    paragraphs: [
      {
        body: "Made-to-order dimensions allow every sofa, console, and dining table to fit compact rooms cleanly while keeping pathways effortless.",
      },
    ],
  },
  {
    slug: "the-power-of-lighting",
    date: "July 18, 2023",
    category: "Inspiration",
    title: "The Power of Lighting: Illuminating Your Space for Style and Function",
    excerpt:
      "Pairing ambient pendants, accent lamps, and natural daylight to highlight materials and craftsmanship.",
    image: "/sites/beetlepro/images/4UuR2Rt492iWCiPFRAlowVW8-dc6f19804e.jpg",
    readTime: "5 min read",
    paragraphs: [
      {
        body: "Thoughtful layered lighting brings out the tactile grain of timber, stone, and woven upholstery from morning through evening.",
      },
    ],
  },
  {
    slug: "luxury-living-on-a-budget",
    date: "August 1, 2023",
    category: "Houses",
    title: "Luxury Living: Creating a High-End Look on a Budget",
    excerpt:
      "Prioritizing statement anchor pieces and tailored finishes that align design vision with project budgets.",
    image: IMG.catLiving,
    readTime: "5 min read",
    paragraphs: [
      {
        body: "Investing in durable centerpiece sofas, dining tables, and timeless finishes helps spaces feel elevated without compromising quality.",
      },
    ],
  },
  {
    slug: "psychology-of-color",
    date: "August 5, 2023",
    category: "Interiors",
    title: "The Psychology of Color: How Hues Impact Mood in Interior Design",
    excerpt:
      "Choosing calming earth tones, warm timbers, and rich upholstery hues for residential and hospitality interiors.",
    image: IMG.catBedroom,
    readTime: "5 min read",
    paragraphs: [
      {
        body: "Color shapes how a room feels—calm warm neutrals encourage rest in bedrooms, while richer tones invite conversation in dining spaces.",
      },
    ],
  },
  {
    slug: "vintage-vibes-modern-interiors",
    date: "August 8, 2023",
    category: "Interiors",
    title: "Vintage Vibes: Incorporating Retro Elements into Modern Interiors",
    excerpt:
      "Blending heritage artisanal details with crisp contemporary silhouettes.",
    image: IMG.catStorage,
    readTime: "4 min read",
    paragraphs: [
      {
        body: "Classic cane work, turned solid wood, and sculptural curves pair seamlessly with modern architectural lines.",
      },
    ],
  },
  {
    slug: "sustainable-style",
    date: "August 10, 2023",
    category: "Interiors",
    title: "Sustainable Style: Eco-Friendly Interior Design Ideas",
    excerpt:
      "Building heirloom-grade pieces crafted for longevity and mindful material sourcing.",
    image: HERO_ASSETS.storyHands,
    readTime: "5 min read",
    paragraphs: [
      {
        body: "Furniture built from enduring materials and timeless craftsmanship stays in daily use for years instead of being replaced.",
      },
    ],
  },
  {
    slug: "timeless-interior-design-trends",
    date: "November 2, 2023",
    category: "Decoration",
    title: "10 Timeless Interior Design Trends That Are Still Popular Today",
    excerpt:
      "Enduring principles of proportion, natural materials, and bespoke craftsmanship.",
    image: IMG.catDining,
    readTime: "6 min read",
    paragraphs: [
      {
        body: "Honest materials, balanced proportions, and tailored comfort remain the foundation of timeless interiors across decades.",
      },
    ],
  },
  {
    slug: "living-room-furniture-trends-2026",
    date: "September 18, 2026",
    category: "Blog",
    title: "5 Living Room Furniture Trends Taking Over 2026",
    excerpt:
      "Curved modular seating, tactile bouclé upholstery, and warm bespoke woodwork defining contemporary living rooms.",
    image: HERO_ASSETS.atelierLeft,
    readTime: "5 min read",
    paragraphs: [
      {
        body: "Modern living rooms favor welcoming curves, customizable modular sofas, and layered natural textures tailored to everyday living.",
      },
    ],
  },
  {
    slug: "select-the-right-sofa",
    date: "September 25, 2026",
    category: "Blog",
    title: "How to Select the Right Sofa Based on Your Height and Living Style",
    excerpt:
      "Matching seat depth, back height, and arm profile to the way your household relaxes and entertains.",
    image: IMG.sofaHover,
    readTime: "5 min read",
    paragraphs: [
      {
        body: "Because our sofas are made to order, seat depth, cushion firmness, and overall length can be tailored around how you actually sit and live.",
      },
    ],
  },
  {
    slug: "choose-right-sofa-fabric",
    date: "October 4, 2026",
    category: "Blog",
    title: "How to Choose the Right Sofa Fabric and Softness for Your Lifestyle",
    excerpt:
      "Practical guidance on upholstery weaves, softness, and durability for homes and hospitality spaces.",
    image: HERO_ASSETS.atelierRight,
    readTime: "5 min read",
    paragraphs: [
      {
        body: "Selecting the right weave and cushion softness ensures your bespoke sofa ages gracefully with daily residential or commercial use.",
      },
    ],
  },
];

export const FAQS: FaqItem[] = [
  {
    number: "01",
    question: "What furniture and design services do you offer?",
    answer:
      "We specialize in bespoke furniture, luxury imports, interior design, and turnkey solutions. Whether you need a statement piece or a full space transformation, we craft elegance tailored to your vision.",
    group: "Services",
  },
  {
    number: "02",
    question: "Can you customize furniture to match my style?",
    answer:
      "Absolutely! We offer fully customizable furniture, allowing you to select materials, finishes, and dimensions to create a one-of-a-kind masterpiece.",
    group: "Customization",
  },
  {
    number: "03",
    question: "What are your pricing and budget flexibility?",
    answer:
      "Our pricing is based on premium craftsmanship and exclusive materials. We work with clients to align designs with their budgets without compromising on quality.",
    group: "Pricing",
  },
  {
    number: "04",
    question: "What happens if I don’t like the design?",
    answer:
      "Your satisfaction is our priority! We refine and adjust designs based on your feedback to ensure the final outcome exceeds expectations.",
    group: "Customization",
  },
  {
    number: "05",
    question: "Do you provide international sourcing and delivery?",
    answer:
      "Absolutely! We source the finest furniture from Italy, Turkey, Bali, Vietnam, and China, bringing global trends straight to your space, ensuring seamless doorstep delivery across India.",
    group: "Sourcing & Delivery",
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    quote:
      "Furnituno has been an essential partner in bringing our design visions to life. Their seamless blend of global aesthetics and Indian craftsmanship makes them our go-to for bespoke luxury furniture. Every piece reflects precision, quality, and attention to detail — perfectly tailored to each project. Working with the Furnituno team has been a professional and effortless experience, and we highly recommend them for anyone seeking furniture that defines elegance and timeless design.",
    author: "Ar. Manthan Ganatra",
    role: "All about Space",
  },
  {
    quote:
      "Working with Furnituno has been a truly enriching experience. As an architect, I have always believed that spaces speak through the details, and Furnituno’s commitment to precision, craftsmanship, and design integrity reflects that philosophy perfectly. Their ability to blend global design sensibilities with Indian artistry results in furniture that not only complements but elevates architectural spaces. What sets Furnituno apart is their passion for exploring new possibilities, their openness to collaboration, and their dedication to delivering excellence — something I deeply value in every project.",
    author: "Kamal Patel",
    role: "principal architect | KPA Design Studio",
  },
];

export const WHY_US_BENEFITS = [
  {
    title: "Global Expertise at Your Doorstep",
    description:
      "We import furniture from around the globe, including Italy, Turkey, China, Bali, and Vietnam, offering you the best in quality and price. Each piece is carefully curated to suit diverse tastes.",
  },
  {
    title: "100% Made-in-India Craftsmanship",
    description:
      "Proudly crafted by top manufacturers, our Indian-made furniture exemplifies superior artistry and durability.",
  },
  {
    title: "15 Years of Bespoke Excellence",
    description:
      "With over 15 years of expertise, we specialize in home, hotel, and corporate furniture, along with bespoke furniture design and manufacturing.",
  },
  {
    title: "Comprehensive Solutions",
    description:
      "Furnituno is your one-stop destination for furniture, furnishings, and décor, tailored to transform any space effortlessly.",
  },
  {
    title: "Legacy Meets Innovation",
    description:
      "As a second-generation business with a new name, we blend rich heritage with contemporary trends, delivering timeless elegance to every client.",
  },
];

export const ABOUT_PARTNERS = [
  "Italy Partner Workshops",
  "Turkey Craft Studios",
  "Bali Artisans",
  "Vietnam Timber Houses",
  "Maruti Furniture (Est. 1981)",
];

export function getProductBySlug(slug: string): ProductItem | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getProductsByCategory(categorySlug: string): ProductItem[] {
  return PRODUCTS.filter((p) => p.categorySlug === categorySlug);
}

export function getCategoryBySlug(slug: string): CategoryMeta | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}

export function getArticleBySlug(slug: string): BlogArticle | undefined {
  return BLOG_ARTICLES.find((a) => a.slug === slug);
}
