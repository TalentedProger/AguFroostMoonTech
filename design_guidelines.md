# Design Guidelines: Student Projects Showcase SPA

## Design Approach
**Reference-Based Approach** drawing inspiration from:
- **Linear**: Clean typography, subtle animations, modern tech aesthetic
- **Notion**: Friendly, accessible interface with clear information hierarchy
- **Apple**: Minimalist approach with focus on visual storytelling
- **Dribbble/Behance**: Portfolio presentation with emphasis on project showcases

**Design Principles:**
- Modern tech aesthetic appealing to students and developers
- Clear visual hierarchy emphasizing projects as hero content
- Interactive elements that demonstrate technical capability
- Trustworthy, professional yet approachable tone

---

## Typography System

**Font Family:** Inter (primary), with fallback to system fonts
- **Hero Headline:** 56px/64px, weight 700, tight letter-spacing (-0.02em)
- **Section Headers:** 40px/48px, weight 600
- **Project Titles:** 32px/40px, weight 600
- **Subheadings:** 24px/32px, weight 500
- **Body Text:** 16px/24px, weight 400
- **Small Text/Captions:** 14px/20px, weight 400
- **Buttons/CTAs:** 16px, weight 600, uppercase tracking

---

## Layout System

**Spacing Units:** Use Tailwind spacing of 4, 8, 12, 16, 20, 24, 32 (p-4, m-8, gap-12, etc.)

**Section Padding:**
- Desktop: py-20 to py-32
- Mobile: py-12 to py-16

**Container Widths:**
- Full-width sections: w-full with inner max-w-7xl mx-auto
- Content sections: max-w-6xl mx-auto
- Text content: max-w-4xl for readability

**Grid Patterns:**
- Project cards: grid-cols-1 md:grid-cols-2 gap-8
- Feature cards: grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6
- Gallery: grid-cols-2 md:grid-cols-3 gap-4

---

## Component Library

### Hero Section
- Full viewport height (min-h-screen) with centered content
- Left: Text content (60% width on desktop)
- Right: Animated card collage showing app screenshots
- Dual CTAs with primary (solid) and secondary (outline) buttons
- Buttons have backdrop-blur-md bg-white/10 overlay when on images
- Subtle parallax scroll effect on background elements

### Tab Navigation (Projects)
- Sticky tabs below hero
- Active state: border-bottom with accent indicator
- Smooth transition between project views
- Icons optional for Obrazz/Adygyes tabs

### Project Showcase Cards
- Large feature cards with image on left, content on right (alternating)
- Rounded corners (rounded-xl)
- Subtle shadow on hover (transition-shadow duration-300)
- Icon + title + description + CTA structure
- Aspect ratio 16:9 for project screenshots

### Interactive Map (Adygyes)
- Full-width container with max-height of 600px
- Clickable markers with animated pulse effect
- Popup cards on marker click (300px width, positioned absolutely)
- Zoom controls in top-right corner
- Legend/filter buttons at bottom

### Interactive Demo Collage (Obrazz)
- Canvas-based drag-and-drop area (600x800px centered)
- Sidebar with draggable clothing items (thumbnails 80x80px)
- "Randomize" and "Clear" action buttons
- Visual feedback: cursor changes, drop zones highlighted

### QR Code Integration
- QR code size: 200x200px in dedicated card
- Card: p-8, rounded-xl, centered content
- Label above: "Присоединиться в Telegram"
- Instruction text below in small font

### Form Components
- Input fields: p-4, rounded-lg, border with focus:ring
- Dropdown selects: custom styled matching inputs
- Submit button: full width on mobile, auto on desktop
- Form container: max-w-2xl mx-auto with p-8 card wrapper

### Gallery/Screenshots
- Lightbox overlay on click
- Thumbnail grid with hover zoom effect (scale-105)
- Captions below each image (14px, muted text)
- Navigation arrows for carousel view

### Feature Cards (University Benefits)
- Icon at top (48x48px)
- Title (20px bold)
- Description (16px regular)
- Hover lift effect (translate-y-1)
- Background: subtle gradient or solid with border

### Footer
- Multi-column layout: About | Projects | Contact | Social
- Social icons: 24x24px with hover color transition
- Newsletter signup inline input + button
- Legal text: 12px, muted

---

## Animations

**Use Sparingly:**
- Hero cards: subtle float animation (2-3s loop, 10px vertical movement)
- Scroll-triggered fade-ins for sections (intersection observer)
- Hover states: scale(1.02) or lift effect on cards
- Tab switching: 300ms ease-in-out opacity transition
- NO parallax scrolling effects on mobile
- QR code: subtle pulse animation on load

---

## Images Section

**Hero Section:**
1. **hero-team-photo.jpg** (Left side)
   - Candid photo of 3-5 students working together
   - Aspect ratio: 4:3, dimensions: ~800x600px
   - Location: Left 40% of hero section
   - Content: Students at laptops, collaborative setting, modern office/classroom

2. **app-screenshot-collage-bg.png** (Right side)
   - Floating/overlapping app screenshots from Obrazz and Adygyes
   - Dimensions: ~600x800px composition
   - Location: Right 60% of hero, with parallax effect
   - Content: 4-6 phone mockups showing different app screens

**Obrazz Project Tab:**

3. **obrazz-wardrobe-screen.png**
   - Main wardrobe grid view with clothing items
   - Aspect ratio: 9:16 (mobile), ~375x667px
   - Location: Capabilities card #1

4. **obrazz-outfit-creation.png**
   - Carousel categories with drag-drop interface
   - Aspect ratio: 9:16, ~375x667px
   - Location: Capabilities card #2

5. **obrazz-ai-result.png**
   - AI-generated outfit collage result
   - Aspect ratio: 9:16, ~375x667px
   - Location: Capabilities card #3

6. **obrazz-demo-items/** (folder with 8-12 images)
   - Individual clothing items with transparent backgrounds
   - Each: ~200x200px PNG
   - Location: Interactive demo sidebar
   - Content: Shirts, pants, shoes, accessories

**Adygyes Project Tab:**

7. **adygyes-map-overview.png**
   - Full map view with multiple markers
   - Aspect ratio: 16:9, ~1200x675px
   - Location: Interactive map background

8. **adygyes-place-card-1.jpg** through **adygyes-place-card-4.jpg**
   - Tourist destination photos (mountains, waterfalls, monuments)
   - Aspect ratio: 3:2, ~600x400px each
   - Location: Gallery section and map popup cards

9. **adygyes-favorites-screen.png**
   - Mobile screen showing saved places list
   - Aspect ratio: 9:16, ~375x667px
   - Location: Features showcase

**Team/University Section:**

10. **partner-logo-1.png** through **partner-logo-6.png**
    - University partner company logos
    - Each: ~200x100px (transparent background)
    - Location: Partners grid section

11. **university-event-photo.jpg**
    - Hackathon or meetup event photo
    - Aspect ratio: 16:9, ~1200x675px
    - Location: University benefits section background

**Icons/UI Elements:**
- Use Heroicons library for all interface icons
- Social media icons: 24x24px from Font Awesome or similar

**Placeholder Strategy:**
- Use Unsplash for team/event photos (tech/student themed)
- Use UI screenshots from similar apps as temporary placeholders
- Generate clothing item silhouettes with simple graphics tools

---

**Critical Implementation Notes:**
- All buttons over hero images must have `backdrop-blur-md` and `bg-white/10` background
- Maintain 8:1 contrast ratio for text on images
- Use lazy loading for all images below fold
- Optimize all images to WebP format with 2x retina versions