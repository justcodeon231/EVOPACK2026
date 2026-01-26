# EvoPack Mobility Group - Assets Directory

This directory contains all media assets for the EvoPack Mobility Group website, organized by page and usage.

## Directory Structure

\`\`\`
assets/
├── home/
│   └── hero/
│       └── hero-bg.jpg (1920x1080px, hero background image)
├── about/
│   └── team/
│       ├── michael-dubois.jpg (500x600px, portrait)
│       ├── sarah-van-der-berg.jpg (500x600px, portrait)
│       └── james-nkosi.jpg (500x600px, portrait)
├── showroom/
│   └── vehicles/
│       ├── bmw-1-series-1.jpg (800x600px, primary view)
│       ├── bmw-1-series-2.jpg (800x600px, interior view)
│       ├── bmw-1-series-3.jpg (800x600px, detail view)
│       ├── bmw-1-series-4.jpg (800x600px, rear view)
│       ├── bmw-m4-1.jpg (800x600px)
│       ├── ferrari-sf90-1.jpg (800x600px)
│       └── [additional vehicle images...]
└── lifestyle/
    ├── lifestyle-1.jpg (1200x800px, editorial image)
    ├── lifestyle-2.jpg (1200x800px, editorial image)
    └── lifestyle-3.jpg (1200x800px, editorial image)
\`\`\`

## Asset Guidelines

### Image Specifications

**Hero Images**
- Dimensions: 1920x1080px minimum
- Format: JPG, optimized for web
- Quality: High (85-95%)
- Usage: Homepage hero background

**Team Portraits**
- Dimensions: 500x600px (3:4 aspect ratio)
- Format: JPG
- Quality: High (85-95%)
- Style: Professional, desaturated/grayscale preferred
- Usage: About page curator profiles

**Vehicle Images**
- Dimensions: 800x600px (4:3 aspect ratio)
- Format: JPG
- Quality: High (85-95%)
- Views needed per vehicle: Primary (front 3/4), Interior, Detail, Rear
- Usage: Showroom grid and vehicle detail pages

**Lifestyle Images**
- Dimensions: 1200x800px
- Format: JPG
- Quality: High (85-95%)
- Style: Editorial, atmospheric
- Usage: Lifestyle page grid

### Naming Conventions

Use kebab-case for all filenames:
- `vehicle-brand-model-view.jpg` (e.g., `bmw-m4-interior.jpg`)
- `team-member-name.jpg` (e.g., `michael-dubois.jpg`)
- `hero-bg.jpg` or `lifestyle-1.jpg` for generic assets

### Component References

#### Navigation
- No logo required (text-only: "EvoPack")

#### Hero Section
- `/assets/home/hero/hero-bg.jpg` - Hero background image

#### About Page
- `/assets/about/team/michael-dubois.jpg` - Founder portrait
- `/assets/about/team/sarah-van-der-berg.jpg` - Senior Curator portrait
- `/assets/about/team/james-nkosi.jpg` - Acquisition Specialist portrait

#### Showroom/Vehicle Detail
- `/assets/showroom/vehicles/[brand-model-n].jpg` - Vehicle images
- Multiple views per vehicle (minimum 4 images)

#### Lifestyle Page
- `/assets/lifestyle/lifestyle-[n].jpg` - Editorial grid images

## Adding New Assets

When adding new assets:

1. Follow the naming conventions above
2. Place files in the appropriate subdirectory
3. Use recommended dimensions and formats
4. Optimize images for web before uploading
5. Update component imports if needed

## Image Optimization

All images should be optimized using tools like:
- ImageOptim
- TinyPNG
- Squoosh
- Next.js Image Optimization (automatic)

Target file sizes:
- Hero images: < 200KB
- Vehicle images: < 100KB
- Team portraits: < 80KB
- Lifestyle images: < 150KB

## Fallbacks

If an asset is missing, components will fallback to:
- Placeholder images via `/placeholder.svg?height=[h]&width=[w]`
- This ensures the layout remains intact during development

---

**Note:** This directory structure ensures clean organization and makes it easy to locate and replace assets without breaking component references.
