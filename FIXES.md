# Server → Client Component Serialization Fixes

## Problem
Next.js App Router does not allow passing non-serializable values (React components, functions, class instances) from Server Components to Client Components. The website had multiple instances where Lucide React icon components were being passed as props from Server Components to the Client Component `Button`.

## Solution Applied

### 1. Updated Button Component (`components/common/Button.jsx`)

**Before:**
```jsx
export default function Button({ 
  icon: Icon,  // Icon component passed directly
  ...
})
```

**After:**
```jsx
export default function Button({ 
  icon,  // String name of icon (e.g., "Phone", "Mail", "ArrowRight")
  ...
})

// Resolve icon component from string name inside the client component
const IconComponent = icon && Icons[icon] ? Icons[icon] : null;
```

**Benefits:**
- Accepts serializable string values instead of component references
- Imports all Lucide icons internally: `import * as Icons from 'lucide-react'`
- Resolves icon dynamically at runtime in the client component
- Maintains all existing functionality (variants, sizes, animations)

### 2. Fixed All Icon Prop Usage

Updated all instances across the project where icons were passed as components:

#### Homepage Components
- ✅ `components/home/Hero.jsx` - Changed `icon={ArrowRight}` to `icon="ArrowRight"`
- ✅ `components/home/AdmissionCTA.jsx` - Changed `icon={ArrowRight}` to `icon="ArrowRight"`

#### About Pages
- ✅ `app/about/principal/page.js` - Changed `icon={ArrowLeft}` to `icon="ArrowLeft"`
- ✅ `app/about/mission-vision/page.js` - Changed `icon={ArrowLeft}` to `icon="ArrowLeft"`
- ✅ `app/about/team/page.js` - Changed `icon={ArrowLeft}` to `icon="ArrowLeft"`

#### Academics Pages
- ✅ `app/academics/school/page.js` - Changed `icon={ArrowLeft}` to `icon="ArrowLeft"`
- ✅ `app/academics/plus-two/page.js` - Changed `icon={ArrowLeft}` to `icon="ArrowLeft"`

#### Other Pages
- ✅ `app/facilities/page.js` - Changed `icon={Icons.Download}` to `icon="Download"`
- ✅ `app/contact/page.js` - Changed `icon={Icons.Send}` to `icon="Send"` and `icon={Icons.Navigation}` to `icon="Navigation"`

### 3. Updated Imports

Removed icon imports from Server Components where they were only used for Button props:

**Example:**
```jsx
// Before
import { ArrowRight, Phone } from 'lucide-react';

// After (removed ArrowRight since it's no longer needed)
import { Phone } from 'lucide-react';
```

Icons that are used directly in the Server Component JSX (not as Button props) remain imported normally.

## Result

✅ **Build Status**: SUCCESS
```
✓ Generating static pages using 17 workers (16/16)
✓ Finalizing page optimization
```

✅ **Dev Server Status**: Running without errors on http://localhost:3001

✅ **All 16 pages compile successfully**:
- `/` (Homepage)
- `/_not-found` (404 page)
- `/about` and 3 subpages
- `/academics` and 2 subpages  
- `/admissions`
- `/activities`
- `/contact`
- `/facilities`
- `/gallery`

## Key Principles Maintained

1. **Server/Client Architecture Preserved**: Did not convert entire pages to client components unnecessarily
2. **Component API Maintained**: Button component still accepts the same props, just with string icon names
3. **Functionality Unchanged**: All button variants, styles, animations, and behaviors work exactly as before
4. **Type Safety**: Icon string names are validated at runtime (`Icons[icon]` returns undefined for invalid names)

## Usage Examples

### Correct Usage (After Fix)
```jsx
// Server Component
<Button href="/contact" variant="primary" icon="Phone">
  Call Us
</Button>

<Button href="/admissions" showArrow>
  Learn More
</Button>
```

### Available Icon Names
Any icon from Lucide React can be used as a string:
- "ArrowRight"
- "ArrowLeft"
- "Phone"
- "Mail"
- "Download"
- "Send"
- "Navigation"
- "GraduationCap"
- etc.

## Testing Performed

1. ✅ Build succeeds: `npm run build`
2. ✅ Dev server runs: `npm run dev`
3. ✅ No serialization errors
4. ✅ All pages compile statically
5. ✅ Button component works with all icon variants

## Future Considerations

If additional icons are needed:
1. Use the string name of any Lucide React icon
2. The Button component will automatically resolve it
3. If an invalid icon name is provided, no icon will render (graceful fallback)

## Files Modified

1. `components/common/Button.jsx` - Updated to accept string icon names
2. `components/home/Hero.jsx` - Fixed icon prop
3. `components/home/AdmissionCTA.jsx` - Fixed icon prop
4. `app/about/principal/page.js` - Fixed icon prop and imports
5. `app/about/mission-vision/page.js` - Fixed icon prop and imports
6. `app/about/team/page.js` - Fixed icon prop and imports
7. `app/academics/school/page.js` - Fixed icon prop and imports
8. `app/academics/plus-two/page.js` - Fixed icon prop and imports
9. `app/facilities/page.js` - Fixed icon prop
10. `app/contact/page.js` - Fixed icon props

Total: 10 files modified to fix all Server → Client serialization issues.
