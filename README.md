# Product Listing Page - E-Comm

A responsive Product Listing Page built with React, TypeScript, and Tailwind CSS, designed to match the provided Figma designs.

## Features

### 🎨 Design & UI
- **Responsive Design**: Fully responsive across desktop (1024px+), tablet (768px), and mobile (320px+)
- **Figma-Faithful**: Matches the provided Figma designs exactly
- **Modern UI**: Clean, professional interface with smooth animations and transitions
- **Accessibility**: Full keyboard navigation, ARIA attributes, and focus management

### 🛍️ Product Features
- **Product Grid**: Responsive grid layout with hover effects
- **Product Cards**: Complete product information with images, ratings, prices, and badges
- **HOT Badges**: Visual indicators for hot deals and discounts
- **Color Selector**: Interactive color filtering with visual color swatches
- **Quick Actions**: Wishlist, compare, and quick view functionality

### 🔍 Filtering & Sorting
- **Advanced Filters**: Brand, color, price range, hot deals, and category filters
- **Collapsible Sidebar**: Expandable filter sections with smooth animations
- **Sorting Options**: Sort by name, price, or popularity (ascending/descending)
- **URL Sync**: All filters and pagination state synced with URL parameters
- **Reset Functionality**: Easy filter reset with one click

### 📱 Responsive Features
- **Mobile Drawer**: Sidebar collapses into a mobile-friendly drawer
- **Touch-Friendly**: Optimized for touch interactions on mobile devices
- **Flexible Grid**: Adapts to different screen sizes automatically
- **Performance**: Lazy loading and skeleton loaders for optimal performance

### ♿ Accessibility
- **Keyboard Navigation**: Full keyboard support for all interactive elements
- **Screen Reader Support**: Proper ARIA labels and semantic HTML
- **Focus Management**: Clear focus indicators and logical tab order
- **Alt Text**: Descriptive alt text for all images

## Tech Stack

- **React 18** - Modern React with hooks
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **React Router DOM** - Client-side routing
- **Custom Hooks** - Reusable state logic

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd product-listing-page
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

### Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build` folder.

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Badge.tsx       # Badge component for labels
│   ├── FilterPanel.tsx # Top filter bar
│   ├── Footer.tsx      # Footer component
│   ├── Navbar.tsx      # Navigation bar
│   ├── Pagination.tsx  # Pagination controls
│   ├── ProductCard.tsx # Individual product card
│   ├── ProductGrid.tsx # Product grid layout
│   ├── Rating.tsx      # Star rating component
│   
├── data/               # Mock data and constants
│   └── mockData.ts     # Product data and filter options
├── pages/              # Page components
│   └── ProductListingPage.tsx
├── types/              # TypeScript type definitions
│   └── index.ts        # All type interfaces
├── App.tsx             # Main app component
├── App.css             # Global styles
├── index.tsx           # App entry point
└── index.css           # Tailwind imports
```

## Key Components

### ProductCard
- Displays product information with image, title, rating, and price
- Includes HOT badges and discount indicators
- Quick action buttons for wishlist and compare
- Color selector display
- Responsive design with hover effects

### Sidebar
- Collapsible filter sections
- Brand, color, price range, and category filters
- Mobile-friendly drawer implementation
- Smooth expand/collapse animations

### FilterPanel
- Top-level filter controls
- Sort options with direction toggle
- Items per page selector
- Mobile filter button

### Pagination
- Smart page number display with ellipsis
- Previous/Next navigation
- Page information display
- Responsive design

## Responsive Breakpoints

- **Mobile**: 320px - 767px
- **Tablet**: 768px - 1023px
- **Desktop**: 1024px+

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance Features

- **Lazy Loading**: Images load as needed
- **Skeleton Loaders**: Loading states for better UX
- **Optimized Images**: Responsive image sizing
- **Efficient Rendering**: React.memo and useMemo optimizations

## Accessibility Features

- **WCAG 2.1 AA Compliant**: Meets accessibility standards
- **Keyboard Navigation**: Full keyboard support
- **Screen Reader Support**: Proper ARIA attributes
- **Focus Management**: Clear focus indicators
- **Semantic HTML**: Proper heading structure and landmarks

## Customization

### Colors
Update the color scheme in `tailwind.config.js`:

```javascript
colors: {
  primary: {
    blue: '#40BFFF',
    red: '#FB7181',
    yellow: '#FFC833',
  },
  // ... other colors
}
```

### Typography
Modify font families in the Tailwind config:

```javascript
fontFamily: {
  'poppins': ['Poppins', 'sans-serif'],
  'proxima': ['Proxima Nova', 'sans-serif'],
}
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Acknowledgments

- Design inspiration from the provided Figma designs
- Icons from Heroicons
- Images from Unsplash
- Fonts from Google Fonts
