# Best Online Offers - Affiliate Product Review Website

A modern, high-converting affiliate marketing website built with Next.js, showcasing products from Amazon and Flipkart with beautiful design and excellent user experience.

## Features

- **Modern Dark Design**: Inspired by bestreviews.guide with golden accents
- **Product Categories**: Browse products by Electronics, Home & Garden, Sports, Fashion, Beauty, and more
- **Advanced Search**: Powerful search with filtering by price, rating, and category
- **Affiliate Integration**: Direct Amazon and Flipkart affiliate links
- **Admin Panel**: Manage products and categories easily
- **Responsive Design**: Fully optimized for mobile, tablet, and desktop
- **Fast Performance**: Built with Next.js for optimal speed

## Quick Start

### Installation

1. Clone the repository
2. Install dependencies:
   \`\`\`bash
   npm install
   \`\`\`

3. Run development server:
   \`\`\`bash
   npm run dev
   \`\`\`

4. Open http://localhost:3000 in your browser

### File Structure

\`\`\`
components/
├── header.tsx                 # Navigation with search
├── hero.tsx                  # Homepage hero section
├── popular-categories.tsx    # Category grid
└── admin/                    # Admin components
app/
├── page.tsx                  # Homepage
├── categories/               # Category pages
├── products/                 # Product details
├── search/                   # Search results
└── admin/                    # Admin dashboard
\`\`\`

## Pages

- **Home** (`/`) - Landing page with hero and popular categories
- **Categories** (`/categories`) - Browse all product categories
- **Category Products** (`/categories/[id]`) - Products in specific category
- **Product Details** (`/products/[id]`) - Detailed product information
- **Search** (`/search`) - Global search with advanced filters
- **Admin** (`/admin`) - Manage products and categories

## Technologies Used

- **Next.js 16** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS v4** - Styling
- **shadcn/ui** - UI components
- **Lucide Icons** - Icons

## Monetization

Add your affiliate links from:
- **Amazon Associates**: https://associates.amazon.in
- **Flipkart Affiliate**: https://flipkart.com/affiliates

## Deployment

See [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md) for step-by-step instructions to:
1. Push to GitHub
2. Deploy to Vercel
3. Connect your custom domain

## License

MIT - Feel free to use and modify for your affiliate business.

---

Built with love for online shoppers. Start earning passive income today!
