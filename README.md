# Gourav Lifters & Crane Services

A modern, responsive React web application for **Gourav Lifters and Crane Services** — a material handling equipment company specializing in forklifts, stackers, cranes, and related products.

## Features

- **Landing Page** — Hero section, services, product categories, testimonials, stats, brand marquee
- **Product Catalog** — Filterable product grid/list with category, brand, and power type filters
- **Product Detail** — Individual product pages with specs, features, inquiry form, and related products
- **Contact Page** — Contact form, company info, FAQ section, WhatsApp integration
- **About Page** — Company story, values, timeline, testimonials
- **Responsive Design** — Fully responsive across mobile, tablet, and desktop
- **Smooth Animations** — Framer Motion animations throughout
- **Modern UI** — Clean, professional design with Tailwind CSS

## Tech Stack

- **React 18** — UI library
- **Vite** — Build tool
- **React Router DOM** — Client-side routing
- **Tailwind CSS** — Utility-first CSS framework
- **Framer Motion** — Animations
- **Lucide React** — Icons

## Pages

| Page | Route | Description |
|------|-------|-------------|
| Home | `/` | Landing page with hero, services, categories, testimonials |
| Catalog | `/catalog` | Product catalog with filters (grid/list view) |
| Catalog (Category) | `/catalog/:categoryId` | Filtered catalog by category |
| Product Detail | `/product/:id` | Individual product page with inquiry |
| Contact | `/contact` | Contact form, info, FAQ |
| About | `/about` | Company story, values, timeline |

## Product Categories

1. **Forklifts** — Diesel, Electric, LPG forklifts (3-7 ton capacity)
2. **Stackers** — Manual, Semi-electric, Full electric stackers
3. **Cranes** — Mobile, All-terrain, EOT cranes
4. **Attachments & Parts** — Clamps, extensions, drum handlers, batteries

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone or extract the project
cd gourav-lifters

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

### Project Structure
```
gourav-lifters/
├── public/
│   └── images/           # Product images
├── src/
│   ├── components/       # Reusable components
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   └── ScrollToTop.jsx
│   ├── pages/            # Page components
│   │   ├── Home.jsx
│   │   ├── Catalog.jsx
│   │   ├── ProductDetail.jsx
│   │   ├── Contact.jsx
│   │   └── About.jsx
│   ├── data/
│   │   └── products.js   # Product & category data
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## Customization

### Adding Products
Edit `src/data/products.js` to add or modify products:

```javascript
{
  id: 18,
  name: "Your Product Name",
  category: "forklifts", // forklifts | stackers | cranes | attachments
  brand: "Brand Name",
  capacity: "3 Tons",
  liftHeight: "4.5 Meters",
  power: "Diesel", // Diesel | Electric | LPG | Manual | Semi-Electric | Hydraulic
  image: "image-url",
  description: "Product description",
  features: ["Feature 1", "Feature 2"],
  price: "₹10,00,000",
  badge: "Optional Badge",
  condition: "New"
}
```

### Updating Company Info
- **Contact details**: Edit `src/pages/Contact.jsx`
- **Company info**: Edit `src/pages/About.jsx`
- **Navbar/Footer**: Edit `src/components/Navbar.jsx` and `src/components/Footer.jsx`

### Colors
Brand colors are defined in `tailwind.config.js`:
- Primary: `brand-500` (#e8890a) — Orange/amber
- Dark: `dark-900` (#0f172a) — Slate dark

## License

This project is created for Gourav Lifters & Crane Services.
