# INFERNO Fire Monitoring System - Design Guidelines

## Design Approach
**Strictly User-Defined Specifications** - This project has explicit design requirements that must be followed precisely. All design decisions are predetermined by the user specifications.

## Core Design Principles

### Color Palette (Strictly Enforced)
- **Background**: Black (#000000) - Used universally across entire application
- **Text & Accents**: Orange (#FF5F1F) - The only accent color permitted
- **No other colors allowed** - Maintain strict two-color scheme for futuristic minimalism

### Typography
- **Font Family**: Choose one from: Poppins, Orbitron, or Montserrat
- **Hierarchy**: 
  - Large bold heading for "INFERNO" brand
  - Smaller secondary text for full form
  - Consistent sizing for alert boxes, contact info, and body content

### Layout System
- **Desktop-style application** with fixed left navigation panel
- **Spacing**: Use consistent padding within alert boxes, navigation items, and content sections
- **Navigation**: Vertical left panel (fixed width) with remaining space for content area

## Component Library

### Navigation Panel (Left Sidebar)
- Vertical panel containing 4 navigation buttons: Home Page, Alerts, History, Contact Us
- Active panel highlighted in orange (#FF5F1F)
- Inactive panels in muted treatment
- Orange text/icons throughout

### Home Page
- Centered bold "INFERNO" heading in orange
- Secondary line: "Integrated Network for Fire Emission and Radiative Investigation Operation"
- Static India map image/SVG with red dot markers on Punjab, Haryana, and Uttar Pradesh indicating fire hotspots

### Alerts Panel
- Alert boxes arranged chronologically (latest first) containing:
  - **Bathinda** — (30.2110° N, 74.9455° E) — 11:50 AM
  - **Sangrur** — (30.2458° N, 75.8420° E) — 11:20 AM
  - **Fatehabad** — (29.5110° N, 75.4555° E) — 10:45 AM
- Each box: orange border, black background, orange text
- Bathinda alert is clickable

### Bathinda Detail Window
Opens when Bathinda alert clicked, displaying 5 sections:

1. **Thermal Sensor Infrared and Fusion**: 2-3 satellite images of India showing heat zones
2. **RGB Camera Fusion**: 2-3 India images from RGB fusion cameras
3. **Infrared Sensor Fusion**: 2-3 infrared images showing emission intensity
4. **Emission Sensor Fusion**: 2-3 emission detection images
5. **False Alarm Filtering Section**: Source and location details

**Bottom of window**: Bold bright orange text: "Probability of Fire Detection: Above 80%"

### History Panel
- Search bar positioned at top-left
- Three location boxes: Bathinda, Sangrur, Fatehabad
- Only Bathinda is clickable
- Bathinda click opens small window displaying: "No records now."

### Contact Us Page
Center-aligned orange text displaying:
- Phone: +91 9876543210
- Phone: +91 9123456780
- Email: inferno.support@gmail.com
- Email: info@inferno.in

## Animations & Transitions
- **Panel Switching**: Smooth fade or slide transitions when navigating between sections
- Keep transitions subtle and professional

## Images
- **Home Page**: Static India map (SVG or image) with fire hotspot markers
- **Bathinda Detail Window**: Placeholder satellite sensor images (2-3 per section) showing India with various detection overlays
- All images on black background maintaining the strict color scheme

## Quality Standards
- Clean, modern, futuristic aesthetic
- Minimal UI with maximum functionality
- Responsive desktop-style layout
- Consistent black and orange theming throughout
- Professional presentation suitable for fire monitoring operations