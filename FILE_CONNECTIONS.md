# File Connections - Dr. Suradkar Clinic

## Navigation Structure
All HTML pages are now connected with a standardized navigation bar:

- **Home** → `index.html`
- **About** → `about.html`
- **Services** → `services.html`
- **Conditions** → `conditions.html`
- **Gallery** → `gallery.html`
- **Appointment** → `appointment.html`
- **Contact** → `contact.html`

## CSS Files Connected
All pages link to these stylesheets:
- `css/style.css` - Main styling
- `css/responsive.css` - Responsive design
- `css/animations.css` - Animation effects
- `css/darkmode.css` - Dark mode support

## JavaScript Files Connected
Each page includes relevant scripts:

| Page | Scripts |
|------|---------|
| All pages | `js/script.js`, `js/darkmode.js` |
| index.html | + `js/gallery.js` |
| conditions.html | + `js/search.js` |
| appointment.html | + `js/appointment.js` |

## Font & Icon Resources
All pages include:
- **Google Fonts**: Poppins font family (300, 400, 500, 600, 700 weights)
- **Font Awesome**: v6.7.2 CSS for icons

## Page Structure
Each page contains:
1. **Header/Navbar** - Consistent navigation with active page indicator
2. **Main Content** - Page-specific sections
3. **Footer** - Copyright notice with links
4. **Scripts** - JavaScript files for functionality

## Cross-Page Links
- Appointment button links to `appointment.html`
- Contact button links to `contact.html`
- All condition cards link to `appointment.html`
- Service cards link to relevant pages

## Navigation Active States
- Each page has an `active` class on its current navigation item
- Logo/home link available on all pages

---
**Status**: ✅ All file connections standardized and verified
**Last Updated**: 2026-08-11
