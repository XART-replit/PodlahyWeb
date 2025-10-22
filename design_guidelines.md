# Design Guidelines: Podlahářská Firma Website

## Design Approach
**Reference-Based Approach**: Inspired by modern service/trade business websites with emphasis on craftsmanship and quality. Drawing from successful flooring and home improvement sites that balance professionalism with warmth and approachability.

## Core Design Principles
- **Trust through Authenticity**: Showcase real work, materials, and craftsmanship
- **Warmth & Professionalism**: Natural materials palette creating inviting yet professional atmosphere
- **Clear Information Hierarchy**: Easy access to services, pricing, and contact details

## Color Palette

### Light Mode
- **Primary**: 30 25% 92% (Warm cream/off-white backgrounds)
- **Secondary**: 25 40% 85% (Light sand for cards and sections)
- **Wood Accent**: 30 35% 45% (Medium oak brown for headers, CTAs)
- **Dark Wood**: 25 30% 25% (Dark walnut for text, emphasis)
- **Neutral Gray**: 0 0% 40% (Body text)
- **Border**: 30 20% 85% (Subtle dividers)

### Supporting Colors
- **Success/Trust**: 150 25% 45% (Muted forest green for accents)
- **Background Variations**: Alternate between cream (30 25% 92%) and lighter sand (35 30% 96%)

## Typography

**Font Stack**: 
- **Primary**: 'Inter', sans-serif for UI elements, navigation, buttons
- **Headings**: 'Playfair Display', serif for page titles and major headings (adds craftsman elegance)
- **Body**: 'Inter', sans-serif for all body text

**Scale**:
- H1: text-5xl md:text-6xl font-bold (Playfair Display)
- H2: text-3xl md:text-4xl font-semibold (Playfair Display)
- H3: text-2xl md:text-3xl font-semibold (Inter)
- H4: text-xl font-semibold (Inter)
- Body: text-base leading-relaxed
- Small: text-sm

## Layout System

**Spacing Units**: Use Tailwind units of 4, 6, 8, 12, 16, 20, 24 for consistent rhythm
- Section padding: py-16 md:py-24
- Container max-width: max-w-7xl
- Card padding: p-6 md:p-8
- Gap between elements: gap-6 md:gap-8

**Grid System**:
- Desktop: 3-column for services/materials (grid-cols-1 md:grid-cols-3)
- Tablet: 2-column (md:grid-cols-2)
- Mobile: Single column stacking

## Component Library

### Navigation
- Fixed header with subtle shadow (shadow-sm)
- Logo left, navigation links right
- Mobile: Hamburger menu
- Background: cream with slight opacity backdrop-blur
- Active link: wood accent color underline

### Hero Section (Homepage)
- Full-width hero with large background image of beautiful installed flooring
- Overlay: subtle dark gradient (from transparent to rgba(0,0,0,0.3))
- H1 with company name in Playfair Display
- Subheading describing services
- Primary CTA button with blur background
- Height: min-h-[600px] md:min-h-[700px]

### Cards (Services/Materials)
- White/cream background with subtle shadow (shadow-md)
- Rounded corners: rounded-xl
- Hover: slight lift (hover:shadow-lg transition)
- Image at top (aspect-square or aspect-video)
- Title, description, optional price

### Pricing Table (Ceník)
- Clean table with alternating row backgrounds
- Header row: wood accent background with white text
- Borders: subtle (border-neutral-200)
- Responsive: stacks to cards on mobile

### Contact Form
- 2-column layout (form + company info/map)
- Input fields: cream background, wood accent borders on focus
- Labels: dark wood color
- Submit button: wood accent with hover darkening
- Success states: muted green

### Footer
- 3-column grid (services, contact, social)
- Dark wood background with cream text
- Sections divided by vertical borders
- Copyright bar at bottom

### Buttons
- Primary: wood accent background, cream text, rounded-lg, px-8 py-3
- Secondary: outline with wood accent border, hover fills
- On images: blur background (bg-white/20 backdrop-blur-md)

### Image Gallery
- Masonry or grid layout for completed projects
- Lightbox functionality on click
- Captions with project details

## Images

### Required Images & Placement

**Homepage**:
- Hero: Large, high-quality image of beautifully installed hardwood flooring in modern living room (professional photography showing craftsmanship)
- Gallery Section: 6-8 images showing various completed projects (different wood types, rooms, styles)
- Before/After: Optional 2-3 comparison images

**Ceník (Pricing)**:
- Material samples: 3-6 images showing different flooring materials (dřevo, vinyl, laminát)
- Close-up detail shots showing quality and texture

**Kontakt (Contact)**:
- Optional: Storefront or workshop photo
- Map: Embedded Google Maps showing location

**General**:
- All images should emphasize natural wood tones, craftsmanship, and quality
- Images should be warm-toned to match color palette
- Professional photography preferred over stock photos

## Responsive Behavior
- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Navigation collapses to hamburger below md
- Multi-column grids stack to single column on mobile
- Text sizes reduce appropriately (text-4xl becomes text-3xl, etc.)
- Padding/spacing reduces by 30-40% on mobile

## Animations
**Minimal & Purposeful**:
- Smooth scroll behavior
- Card hover elevations (transition-all duration-300)
- Menu slide-in (mobile)
- Form input focus states
- NO parallax effects, NO scroll-triggered animations

## Accessibility
- Sufficient color contrast (WCAG AA minimum)
- Keyboard navigation support
- Alt text for all images
- Semantic HTML5 structure
- Focus states visible and clear

## SEO Integration
- Structured data: LocalBusiness schema in JSON-LD
- Meta descriptions for each page (150-160 characters)
- Open Graph tags with images
- Sitemap.xml generation
- Robots.txt allowing all crawlers