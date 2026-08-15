# Himal Academy Images

This folder contains all images for the Himal Academy website.

## Image Organization

```
images/
├── logo/               # School logo
│   └── himal-academy-logo.png
│
├── school/            # General school photos
│   ├── hero.jpg       # Main homepage hero image
│   ├── campus.jpg     # Campus overview
│   ├── building.jpg   # School building
│   └── classroom.jpg  # Classroom photos
│
├── team/              # Leadership team photos
│   ├── principal.jpg
│   ├── chairman.jpg
│   └── vice-principal.jpg
│
├── facilities/        # Facility photos
│   ├── classroom.jpg
│   ├── laboratory.jpg
│   ├── library.jpg
│   ├── computer-lab.jpg
│   ├── sports.jpg
│   ├── residential.jpg
│   └── bus.jpg
│
├── activities/        # Activity and event photos
│   ├── music.jpg
│   ├── dance.jpg
│   ├── art.jpg
│   ├── sports-day.jpg
│   └── annual-day.jpg
│
└── gallery/          # Gallery images
    ├── campus-01.jpg
    ├── sports-01.jpg
    ├── events-01.jpg
    └── ... (add more as needed)
```

## How to Add Images

### Logo
1. Place your logo file at: `images/logo/himal-academy-logo.png`
2. The logo should be a PNG with transparent background
3. Recommended size: 200x200px or larger (square aspect ratio)

### Hero Image
1. Place your hero image at: `images/school/hero.jpg`
2. Recommended size: 1920x1080px (landscape)
3. Make sure the image has good contrast for text overlay

### Team Photos
1. Place team member photos in: `images/team/`
2. Name them clearly (e.g., `principal.jpg`, `vice-principal.jpg`)
3. Recommended size: 800x1000px (portrait)
4. Update the image path in `/data/teamData.js` if you use different names

### Gallery Images
1. Place gallery images in: `images/gallery/`
2. Use descriptive names (e.g., `campus-main-building.jpg`, `sports-football-match.jpg`)
3. Add entries to `/data/galleryData.js` with:
   - `id`: unique identifier
   - `src`: path to the image
   - `title`: image title
   - `category`: one of (campus, students, activities, sports, events, facilities)
   - `alt`: descriptive alt text

## Image Requirements

- **Format**: JPG for photos, PNG for logos and graphics
- **Quality**: High quality but optimized for web (under 500KB per image recommended)
- **Dimensions**: 
  - Hero images: 1920x1080px
  - Feature images: 1200x800px
  - Portraits: 800x1000px
  - Gallery: 1200x800px or larger
  - Logo: 200x200px minimum

## Image Optimization

The website uses Next.js Image component which automatically:
- Optimizes images for web
- Serves images in modern formats (WebP)
- Lazy loads images
- Provides responsive images

## Fallback System

If an image is missing, the website will show a placeholder with an icon instead of a broken image. This ensures the website remains functional even without all images.

## Adding New Images

1. Place the image file in the appropriate folder
2. Update the relevant data file:
   - `/data/schoolData.js` - for school images
   - `/data/teamData.js` - for team member photos
   - `/data/facilitiesData.js` - for facility photos
   - `/data/activitiesData.js` - for activity photos
   - `/data/galleryData.js` - for gallery images
3. Test the website to ensure images load correctly

## Important Notes

- The logo image provided by the user should be saved as `logo/himal-academy-logo.png`
- All image paths in data files are relative to `/public/` directory
- Use forward slashes (/) in paths, not backslashes (\)
- Image filenames should not contain spaces (use hyphens instead)
