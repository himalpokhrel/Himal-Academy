# Himal Academy Official Website

A modern, responsive official website for Himal Academy built with Next.js, React, JavaScript, and Tailwind CSS.

## 🎓 About

This is the official website for **Himal Academy**, a well-established educational institution located in Tulsipur Sub-Metropolitan City, Dang district, Lumbini Province, Nepal. The website showcases the school's programs from Early Childhood Development (ECD) through Higher Secondary Education (+2 Science, Management, and Law).

## ✨ Features

- **Modern Design**: Clean, professional design with green (#006B2D) and yellow (#FFD500) brand colors
- **Fully Responsive**: Works perfectly on all devices (mobile, tablet, desktop)
- **Data-Driven Architecture**: Easy content management through centralized data files
- **Image Management System**: Simple image replacement without code changes
- **Complete Pages**:
  - Homepage with multiple sections
  - About (Introduction, Principal's Message, Mission & Vision, Team)
  - Academics (School Level, +2 Programs)
  - Admissions (Process, Requirements, Contact)
  - Facilities (Infrastructure, Transportation)
  - Activities (ECA, Sports, Events)
  - Gallery (with filtering and lightbox)
  - Contact (with form and map)
- **SEO Optimized**: Proper metadata and semantic HTML
- **Accessibility**: ARIA labels, keyboard navigation, focus states
- **Performance**: Optimized images, lazy loading, efficient rendering

## 🚀 Technology Stack

- **Framework**: Next.js 15.x (App Router)
- **UI Library**: React 19.x
- **Language**: JavaScript (JSX)
- **Styling**: Tailwind CSS 4.x
- **Icons**: Lucide React
- **Image Optimization**: Next.js Image component
- **Fonts**: Poppins (headings) and Inter (body)

## 📋 Prerequisites

- Node.js 18.x or higher
- npm or yarn package manager

## 🔧 Installation

1. **Navigate to the project directory**:
   ```bash
   cd himal-academy
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   ```

4. **Open your browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🏗️ Project Structure

```
himal-academy/
├── app/                          # Next.js App Router pages
│   ├── about/                   # About section pages
│   ├── academics/               # Academic programs pages
│   ├── admissions/              # Admissions page
│   ├── activities/              # Activities page
│   ├── contact/                 # Contact page
│   ├── facilities/              # Facilities page
│   ├── gallery/                 # Gallery page
│   ├── layout.js               # Root layout with Navbar/Footer
│   ├── page.js                 # Homepage
│   ├── not-found.js            # 404 page
│   └── globals.css             # Global styles and CSS variables
│
├── components/                  # React components
│   ├── common/                 # Reusable components
│   │   ├── Navbar.jsx         # Navigation bar
│   │   ├── Footer.jsx         # Footer
│   │   ├── Button.jsx         # Button component
│   │   ├── ImageWithFallback.jsx  # Image with fallback
│   │   ├── SectionTitle.jsx   # Section headers
│   │   └── ScrollToTop.jsx    # Scroll to top button
│   ├── home/                   # Homepage sections
│   ├── gallery/                # Gallery components
│   │   └── Lightbox.jsx       # Image lightbox
│   └── [other]/                # Page-specific components
│
├── data/                        # Centralized data files
│   ├── schoolData.js           # School information
│   ├── teamData.js             # Leadership team
│   ├── academicData.js         # Academic programs
│   ├── facilitiesData.js       # Facilities info
│   ├── activitiesData.js       # Activities and events
│   ├── galleryData.js          # Gallery images
│   └── noticesData.js          # Notices and news
│
├── public/                      # Static assets
│   └── images/                 # Image files
│       ├── logo/               # School logo
│       ├── school/             # School photos
│       ├── team/               # Team photos
│       ├── facilities/         # Facility photos
│       ├── activities/         # Activity photos
│       └── gallery/            # Gallery images
│
└── package.json                # Project dependencies
```

## 📝 Content Management

### Editing School Information

All school information is centralized in data files. Edit these files to update content:

#### 1. Basic School Information
**File**: `data/schoolData.js`

```javascript
export const schoolInfo = {
  name: "Himal Academy",
  tagline: "Education the Power of Union",
  established: "2061 B.S. (2004 A.D.)",
  // ... edit other details
};
```

#### 2. Team Information
**File**: `data/teamData.js`

Add or edit team members:
```javascript
export const leadership = [
  {
    id: "principal",
    name: "Your Name",
    position: "Principal",
    image: "/images/team/principal.jpg",
    bio: "Your biography",
    email: "email@example.com"
  }
];
```

#### 3. Academic Programs
**File**: `data/academicData.js`

Update academic programs, subjects, and requirements.

#### 4. Facilities
**File**: `data/facilitiesData.js`

Update facility information and features.

#### 5. Activities and Events
**File**: `data/activitiesData.js`

Update activities, sports, and events information.

#### 6. Gallery Images
**File**: `data/galleryData.js`

Add new gallery images (see Image Management section below).

## 🖼️ Image Management

### Adding the School Logo

1. Save your logo as: `public/images/logo/himal-academy-logo.png`
2. The logo should be PNG with transparent background
3. Recommended size: 200x200px or larger (square)
4. The logo will automatically appear in the navbar and footer

### Adding School Photos

#### Hero Image (Homepage banner)
1. Place image at: `public/images/school/hero.jpg`
2. Recommended size: 1920x1080px (landscape)
3. Ensure good contrast for text overlay

#### Other School Images
Place images in `public/images/school/`:
- `campus.jpg` - Campus overview
- `building.jpg` - School building
- `classroom.jpg` - Classroom photos
- `students.jpg` - Student photos

### Adding Team Photos

1. Place photos in: `public/images/team/`
2. Name them clearly: `principal.jpg`, `vice-principal.jpg`, etc.
3. Recommended size: 800x1000px (portrait)
4. Update paths in `data/teamData.js` if needed

### Adding Gallery Images

**This is designed to be EXTREMELY easy:**

1. **Place the image** in `public/images/gallery/`:
   ```
   public/images/gallery/sports-football-2024.jpg
   ```

2. **Add ONE entry** to `data/galleryData.js`:
   ```javascript
   export const galleryImages = [
     // ... existing images
     {
       id: "sports-football-2024",
       src: "/images/gallery/sports-football-2024.jpg",
       title: "Football Match 2024",
       category: "sports",  // campus, students, activities, sports, events, facilities
       alt: "Students playing football match"
     }
   ];
   ```

3. **Done!** The image will automatically appear in the gallery with filtering.

### Image Requirements

- **Format**: JPG for photos, PNG for logos
- **Quality**: High quality but optimized (under 500KB recommended)
- **Dimensions**:
  - Hero: 1920x1080px
  - Features: 1200x800px
  - Portraits: 800x1000px
  - Gallery: 1200x800px or larger
  - Logo: 200x200px minimum

### Image Fallback

If an image is missing, the website shows a placeholder instead of a broken image. This ensures the site remains functional while you're adding images.

## 🎨 Customizing Colors

Colors are defined in `app/globals.css`:

```css
:root {
  --primary-green: #006B2D;
  --primary-green-dark: #004D20;
  --accent-yellow: #FFD500;
  /* ... other colors */
}
```

To change the brand colors:
1. Open `app/globals.css`
2. Update the color values
3. Save the file

The entire website will update automatically.

## 🔧 Development Commands

```bash
# Install dependencies
npm install

# Run development server (with hot reload)
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint
```

## 📦 Building for Production

1. **Build the application**:
   ```bash
   npm run build
   ```

2. **Test the production build locally**:
   ```bash
   npm start
   ```

3. **Deploy** to your hosting provider (Vercel, Netlify, etc.)

## 🌐 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Vercel will automatically build and deploy

### Other Platforms

- **Netlify**: Connect GitHub repo, configure build command: `npm run build`
- **Custom Server**: Run `npm run build` then `npm start`

## 📱 Responsive Design

The website is fully responsive and tested on:
- Mobile phones (375px - 768px)
- Tablets (768px - 1024px)
- Laptops (1024px - 1440px)
- Desktops (1440px+)

## ♿ Accessibility

- Semantic HTML5 elements
- ARIA labels where needed
- Keyboard navigation support
- Focus indicators
- Alt text for images
- Good color contrast ratios

## 🔍 SEO

Each page includes:
- Proper title tags
- Meta descriptions
- Open Graph tags
- Semantic heading hierarchy
- Clean URLs

## 🐛 Troubleshooting

### Images not showing?

1. Check the file path is correct in the data file
2. Ensure the image exists in `public/images/`
3. Check the file extension matches (.jpg vs .jpeg)
4. Clear browser cache

### Styles not applying?

1. Restart the development server
2. Clear `.next` folder: `rm -rf .next` then `npm run dev`
3. Check for syntax errors in CSS files

### Build errors?

1. Run `npm install` to ensure all dependencies are installed
2. Check for syntax errors in JSX files
3. Ensure all imports are correct

## 📞 Support

For questions about this website:
- **Email**: himalacademydang@gmail.com
- **Phone**: +977 82-522181

## 📄 License

This website is built for Himal Academy. All content and branding belong to Himal Academy.

## 🙏 Credits

- **Design & Development**: Built with Next.js, React, and Tailwind CSS
- **Icons**: Lucide React
- **Fonts**: Google Fonts (Poppins, Inter)

---

**Last Updated**: 2026
**Version**: 1.0.0

For detailed image management instructions, see `public/images/README.md`
