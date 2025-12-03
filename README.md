# Pheme Software - React Website

Complete React conversion of the WordPress website with **full separation** and all pages implemented.

## Features

✓ **14 Complete Pages** - All pages from the WordPress site converted to React
✓ **React Router Navigation** - Seamless page navigation with proper routing
✓ **All Assets Copied Locally** - Images, CSS, and JS files from WP-website
✓ **No External Dependencies** - Complete independence from original WordPress site
✓ **Responsive Design** - Mobile-friendly layouts
✓ **Modern React** - Hooks, functional components, and React Router v6

## Pages Included

### Main Pages
- **Home** (`/`) - Landing page with hero section and overview
- **About Us** (`/about`) - Company information
- **Contact** (`/contact`) - Contact form and information

### Products (`/products`)
- Knowbots (`/products/knowbots`)
- ILab (`/products/ilab`)
- Smartbots (`/products/smartbots`)
- Vconnect (`/products/vconnect`)
- SOLAR (`/products/solar`)
- Iceberg (`/products/iceberg`)

### Services (`/services`)
- Rich Content (`/services/rich-content`)
- Skill Development (`/services/skill-development`)
  - Center of Excellence (`/services/skill-development/center-of-excellence`)
  - Capability Development (`/services/skill-development/capability-development`)
  - Skill Park (`/services/skill-development/skill-park`)

## Quick Start

```powershell
# Navigate to project
cd companywebsite-react

# Install dependencies (if not already done)
npm install

# Copy assets from WP-website (first time or when WP site changes)
npm run copy-assets

# Start development server
npm run dev
```

Open **http://localhost:5173** in your browser.

## Project Structure

```
companywebsite-react/
├── public/                      # Copied WP assets
│   ├── wp-content/             # All WordPress content (images, themes, plugins)
│   ├── wp-includes/            # WordPress core assets
│   └── index_static.html       # Original HTML for reference
├── src/
│   ├── components/
│   │   └── Layout.jsx          # Main layout with header, nav, footer
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── About.jsx
│   │   ├── Contact.jsx
│   │   ├── products/
│   │   │   ├── Products.jsx    # Products overview
│   │   │   ├── Knowbots.jsx
│   │   │   ├── ILab.jsx
│   │   │   ├── Smartbots.jsx
│   │   │   ├── Vconnect.jsx
│   │   │   ├── Solar.jsx
│   │   │   └── Iceberg.jsx
│   │   └── services/
│   │       ├── Services.jsx    # Services overview
│   │       ├── RichContent.jsx
│   │       ├── SkillDevelopment.jsx
│   │       └── skill-development/
│   │           ├── CenterOfExcellence.jsx
│   │           ├── CapabilityDevelopment.jsx
│   │           └── SkillPark.jsx
│   ├── App.jsx                 # Router configuration
│   ├── main.jsx                # React entry point
│   └── styles.css              # Global styles
├── scripts/
│   └── copy-assets.ps1         # Asset copy script
├── package.json
└── vite.config.mjs
```

## How It Works

1. **Asset Copy**: `npm run copy-assets` copies all images, CSS, and JS from `../WP-website` to `public/`
2. **React Router**: Handles client-side routing for all 14 pages
3. **Layout Component**: Provides consistent header, navigation, and footer across all pages
4. **Page Components**: Each page is a separate React component with its own content
5. **Local Assets**: All images and resources are referenced from the local `public/` folder

## Complete Separation

✓ All WordPress assets copied to `public/` folder
✓ No links to external WordPress site
✓ No dependencies on `WP-website` folder (after asset copy)
✓ All images served locally from `public/wp-content/uploads/`
✓ Can be deployed independently

## Scripts

- `npm run dev` — Start Vite dev server (http://localhost:5173)
- `npm run build` — Build for production (outputs to `dist/`)
- `npm run preview` — Preview production build
- `npm run copy-assets` — Copy assets from WP-website (run when original site changes)

## Development

### Adding New Pages

1. Create component in `src/pages/`
2. Add route in `src/App.jsx`
3. Add navigation link in `src/components/Layout.jsx`

### Updating Styles

Global styles are in `src/styles.css`. All WordPress theme CSS is preserved in `public/wp-content/`.

### Using Images

Images are in `public/wp-content/uploads/`. Reference them like:

```jsx
<img src="/wp-content/uploads/2022/09/your-image.png" alt="Description" />
```

## Deployment

Build for production:

```powershell
npm run build
```

This creates an optimized build in `dist/` ready to deploy to any static hosting:
- Netlify
- Vercel
- GitHub Pages
- AWS S3
- Any web server

## Technologies

- **React 18** - Modern React with hooks
- **React Router v6** - Client-side routing
- **Vite** - Fast build tool and dev server
- **CSS3** - Custom styling with responsive design

## Next Steps (Optional Enhancements)

- Add form validation to Contact page
- Integrate backend for contact form submission
- Add animations and transitions
- Implement image lazy loading
- Add SEO meta tags
- Create blog/news section
- Add search functionality
- Implement dark mode

---

**Built with ❤️ by Pheme Software**
*Software That Matters*
