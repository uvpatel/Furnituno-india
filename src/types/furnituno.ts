export interface CategoryMeta {
  slug: string;
  route: string;
  name: string;
  tagline: string;
  description: string;
  image: string;
  group: "Lounge & Living" | "Tables & Chairs" | "Bedroom Furniture" | "More";
  featuredOnHome?: boolean;
}

export interface ProductSwatch {
  name: string;
  color: string;
}

export interface ProductItem {
  slug: string;
  name: string;
  category: string;
  categorySlug: string;
  badge?: "Bespoke" | "Signature" | "Imported" | "Custom";
  shortDescription: string;
  about: string;
  materials: string;
  craftsmanship: string;
  sourcing: string;
  origin: string;
  customization: string;
  studioImage: string;
  hoverImage: string;
  gallery: string[];
  swatches: ProductSwatch[];
  featuredHome?: boolean;
  freshPick?: boolean;
}

export interface ProjectItem {
  slug: string;
  title: string;
  location: string;
  scope: string;
  image: string;
  featuredOnHome?: boolean;
}

export interface BlogArticle {
  slug: string;
  date: string;
  category: string;
  title: string;
  excerpt: string;
  image: string;
  readTime: string;
  paragraphs: { heading?: string; body: string }[];
}

export interface FaqItem {
  number: string;
  question: string;
  answer: string;
  group: "Services" | "Customization" | "Pricing" | "Sourcing & Delivery";
}

export interface TestimonialItem {
  quote: string;
  author: string;
  role: string;
}

export interface ServicePillar {
  id: string;
  title: string;
  description: string;
  icon: "bespoke" | "sourcing" | "interior" | "turnkey";
}

export interface RoomHotspot {
  id: string;
  productSlug: string;
  title: string;
  category: string;
  xPct: number;
  yPct: number;
  cardPosition: "below" | "left" | "right";
}

export interface BagItem {
  slug: string;
  name: string;
  category: string;
  finish: string;
  image: string;
  quantity: number;
}

export interface InquiryOrder {
  id: string;
  createdAt: string;
  customerName: string;
  email: string;
  phone: string;
  city: string;
  deliveryMethod: string;
  items: BagItem[];
}
