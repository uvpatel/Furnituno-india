# Beetle Pro UI × Furnituno India Content Brief

## Design System (from `https://beetlepro.framer.website`)
- **Palette:**
  - Page background: `#ffffff`
  - Surface / Warm Stone: `#f4f2ef`, `#ece6de`, `#eeeae5`, `#f1ede7`
  - Ink Primary: `#151311`
  - Ink Muted: `#6f6962`
  - Espresso Dark Surface (Footer / Dark Banner): `#2e2824`, `#1f1a17`, `#3d3631`, `#4a423c`
  - Accent / Sale / Badge: `#3e7b57`, `#c2584b`
- **Typography:**
  - Display / Headings / Wordmark: `Lexend Variable` / `Lexend` (400 headings, 500 wordmark), tight tracking (`-0.025em` to `-0.02em`)
  - Body / UI: `Outfit Variable` / `Outfit` (400 body, 500 buttons/labels)
- **Layout & Spacing:**
  - Max content width: `1280px` (`1440px` viewport with `80px` desktop horizontal padding / `40px` hero outer gutter, `20px` mobile padding)
  - Header height: `76px` sticky white top bar with wordmark, 6 nav links, search pill (`Search furniture`), wishlist, bag drawer trigger, account/orders icon
  - Radii: `24px` hero/footer containers, `16px`–`20px` cards/modals, `999px` pills/buttons
- **Motion & Interactions:**
  - Lenis smooth scrolling
  - Scroll reveal (`opacity`, `translateY(14px)` → `0`, cubic-bezier `0.22, 1, 0.36, 1`)
  - Product card hover crossfade (`studio` → `lifestyle`) + bottom `Add to bag` slide-up pill
  - Interactive room hotspots with floating quick-view cards
  - Horizontal carousel with progress bar and Prev/Next controls
  - Slide-over Bag drawer, live Search dropdown, Wishlist persistence (`localStorage`), Promo/Studio Consultation modal (`5000ms` delay, dismissible & persisted)

## Content Integration (`content.md` — Furnituno India)
- **Brand:** Furnituno India (`FURNITUNO`), founded 2020 by ID Harsh Kharadi, sister brand of Maruti Furniture (est. 1981)
- **Contact:** `+91 94090 40767`, `info@furnitunoindia.com`, `Anand, Gujarat, India - 388001`
- **Routes Mapped:**
  - `/` — Home (Hero, Signature Collection, Welcome to Furnituno + 4 Services, Living/Dining & Craftsmanship Banners, Product Range Carousel, Featured Project Eden Rock Room Hotspots, Collections Grid, Testimonials & Frequent Questions, Recent Works & Our Blog)
  - `/about-us` (and `/about`) — Story, Legacy, International Sourcing, Indian Craftsmanship, Testimonials, 5 Why-Us Benefits, Partner Strip, Latest Posts
  - `/collections` (and `/shop`) — Our Product Range, 17 categories, interactive category filter & search
  - `/sofa`, `/dining`, `/chairs`, `/armchairs`, `/rocking-chairs`, `/coffee-tables`, `/beds`, `/consoles`, `/loungers`, `/puffy` — Dedicated category catalog pages with `content.md` descriptions & product grids
  - `/products/[slug]` — Product detail view with gallery, customization/material accordions, and inquiry bag controls
  - `/our-projects` — Portfolio of 11 completed projects with locations
  - `/blog-page` (and `/journal`, `/blog-page/[slug]`, `/journal/[slug]`) — 12 editorial articles
  - `/contacts` (and `/contact`) — Inquiry form (Name, Email, Service, Budget, Timeframe, File Upload + remove, Newsletter) & studio contact details
  - `/faq`, `/shipping-returns`, `/wishlist`, `/orders`, `/cart`, `/checkout`, `/privacy`, `/terms`
