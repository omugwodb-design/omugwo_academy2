# Omugwo Academy - Image Assets

This folder contains all image assets for the Omugwo Academy website and application.
Replace these placeholder images with your actual images.

> **Note:** The placeholder files are SVG format for easy editing. Replace them with **PNG** or **JPG** files of the same base name (e.g., replace `logo-main.svg` with `logo-main.png`).

## Directory Structure

```
/images/
├── branding/          # Logo and branding assets
├── hero/             # Hero section images
├── courses/          # Course thumbnails and images
├── team/             # Team member photos
├── blog/             # Blog post images
├── about/            # About page images
├── testimonials/     # Testimonial photos
├── icons/            # UI icons and graphics
└── backgrounds/      # Background images
```

## Image Specifications

### Branding
| File | Dimensions | Format | Usage |
|------|-----------|--------|-------|
| `branding/logo-main.png` | 400x100px | PNG | Main logo in header |
| `branding/logo-icon.png` | 100x100px | PNG | Favicon and small logo |
| `branding/logo-white.png` | 400x100px | PNG | Logo for dark backgrounds |

### Hero Images
| File | Dimensions | Format | Usage |
|------|-----------|--------|-------|
| `hero/home-hero.jpg` | 1920x1080px | JPG | Homepage hero background |
| `hero/courses-hero.jpg` | 1920x600px | JPG | Courses page hero |
| `hero/about-hero.jpg` | 1920x600px | JPG | About page hero |

### Course Thumbnails
| File | Dimensions | Format | Usage |
|------|-----------|--------|-------|
| `courses/moms-course-thumb.jpg` | 800x450px | JPG | Moms Course thumbnail |
| `courses/dads-course-thumb.jpg` | 800x450px | JPG | Dads Course thumbnail |
| `courses/essential-course-thumb.jpg` | 800x450px | JPG | Essential Course thumbnail |
| `courses/mini-course-thumb.jpg` | 800x450px | JPG | Free Mini Course thumbnail |
| `courses/default-thumb.jpg` | 800x450px | JPG | Default course thumbnail |

### Team Photos
| File | Dimensions | Format | Usage |
|------|-----------|--------|-------|
| `team/founder.jpg` | 600x600px | JPG | Founder photo |
| `team/member-1.jpg` | 600x600px | JPG | Team member 1 |
| `team/member-2.jpg` | 600x600px | JPG | Team member 2 |
| `team/member-3.jpg` | 600x600px | JPG | Team member 3 |

### Blog Images
| File | Dimensions | Format | Usage |
|------|-----------|--------|-------|
| `blog/default-cover.jpg` | 1200x630px | JPG | Default blog post cover |
| `blog/postpartum-care.jpg` | 1200x630px | JPG | Postpartum care article |
| `blog/newborn-tips.jpg` | 1200x630px | JPG | Newborn tips article |

### Testimonials
| File | Dimensions | Format | Usage |
|------|-----------|--------|-------|
| `testimonials/user-1.jpg` | 200x200px | JPG | Testimonial user 1 |
| `testimonials/user-2.jpg` | 200x200px | JPG | Testimonial user 2 |
| `testimonials/user-3.jpg` | 200x200px | JPG | Testimonial user 3 |

### Backgrounds
| File | Dimensions | Format | Usage |
|------|-----------|--------|-------|
| `backgrounds/pattern-light.svg` | Vector | SVG | Light pattern background |
| `backgrounds/pattern-dark.svg` | Vector | SVG | Dark pattern background |
| `backgrounds/cta-bg.jpg` | 1920x600px | JPG | CTA section background |
| `backgrounds/footer-bg.jpg` | 1920x400px | JPG | Footer background |

## Usage in Code

### Current Image References (Replace these URLs)

1. **Home.tsx**
   - Hero image: `https://images.unsplash.com/photo-163121786...
   - Feature images: Various Unsplash URLs

2. **About.tsx**
   - About hero: `https://images.unsplash.com/photo-155...`
   - Team photos: Various Unsplash URLs

3. **CoursesLanding.tsx**
   - Course thumbnails: Various Unsplash URLs

4. **Blog.tsx**
   - Blog covers: Various Unsplash URLs

5. **Team.tsx**
   - Team photos: Various Unsplash URLs

6. **Podcast.tsx**
   - Podcast covers: Various Unsplash URLs

7. **sitebuilder/templates.ts**
   - Template images: Various Unsplash URLs

### How to Replace

1. Create your actual image files with the specifications above
2. Place them in the appropriate subfolder
3. Update the image URLs in the code from Unsplash URLs to local paths:
   - Change: `src="https://images.unsplash.com/photo-..."`
   - To: `src="/images/courses/moms-course-thumb.jpg"`

## Notes

- Keep original image backups
- Optimize images for web (compress JPGs, minimize SVGs)
- Use WebP format for better performance (with JPG fallback)
- Ensure images are responsive for mobile devices
- Add alt text for accessibility
