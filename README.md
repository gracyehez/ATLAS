
# ATLAS Editorial

### Stories, Places & Perspectives

ATLAS Editorial is an independent digital magazine concept exploring architecture, urban environments, culture, travel, and contemporary perspectives.

Developed as a front-end portfolio project, ATLAS demonstrates semantic HTML5, accessible web architecture, responsive design, technical SEO, and performance optimization using native web technologies.



## Live Demo

[![Live Demo](https://img.shields.io/badge/Live_Demo-Visit_ATLAS-2E7D32?style=for-the-badge)](https://gracyehez.github.io/ATLAS/)

**Website:** https://gracyehez.github.io/ATLAS/

### Production Lighthouse Results

The published homepage was independently tested on GitHub Pages.

| Category | Score |
|---|---:|
| Performance | 98/100 |
| Accessibility | 100/100 |
| Best Practices | 100/100 |
| SEO | 100/100 |
| Agentic Navigation | 2/2 |

| Performance Metric | Result |
|---|---:|
| First Contentful Paint | 1.7 s |
| Largest Contentful Paint | 2.1 s |
| Total Blocking Time | 0 ms |
| Cumulative Layout Shift | 0 |
| Speed Index | 1.7 s |

Production results refer to the published homepage.
The individual page results below were recorded in the local development environment.

**Deployment:** GitHub Pages

---


---

## Project Overview

The main objective of this project is to demonstrate how modern, accessible, and high-performance websites can be built using HTML5, CSS3, and Vanilla JavaScript without relying on external frameworks.

The project combines a minimalist editorial identity with structured content, intuitive navigation, responsive layouts, and optimized resource delivery.

## Technologies

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Git](https://img.shields.io/badge/Git-F05032?style=for-the-badge&logo=git&logoColor=white)
![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)
![Lighthouse](https://img.shields.io/badge/Lighthouse-F44B21?style=for-the-badge&logo=lighthouse&logoColor=white)

- HTML5
- CSS3
- Vanilla JavaScript
- Google Fonts
- WebP image optimization
- Git and GitHub
- Chrome DevTools
- Google Lighthouse

## Lighthouse Results

![Performance](https://img.shields.io/badge/Performance-99.2%2F100-brightgreen)
![Accessibility](https://img.shields.io/badge/Accessibility-100%2F100-brightgreen)
![Best Practices](https://img.shields.io/badge/Best_Practices-100%2F100-brightgreen)
![SEO](https://img.shields.io/badge/SEO-100%2F100-brightgreen)

All five pages were individually audited using Google Lighthouse.

| Page | Performance | Accessibility | Best Practices | SEO |
|---|---:|---:|---:|---:|
| Home | 99 | 100 | 100 | 100 |
| Articles | 99 | 100 | 100 | 100 |
| Article | 100 | 100 | 100 | 100 |
| About | 99 | 100 | 100 | 100 |
| Contact | 99 | 100 | 100 | 100 |
| **Average** | **99.2** | **100** | **100** | **100** |

### Performance Metrics

| Page | FCP | LCP | TBT | CLS | Speed Index |
|---|---:|---:|---:|---:|---:|
| Home | 1.4 s | 2.0 s | 0 ms | 0.009 | 1.4 s |
| Articles | 1.4 s | 2.0 s | 0 ms | 0.003 | 1.4 s |
| Article | 0.9 s | 1.7 s | 0 ms | 0.038 | 0.9 s |
| About | 1.4 s | 2.1 s | 0 ms | 0.022 | 1.4 s |
| Contact | 1.4 s | 1.4 s | 0 ms | 0.073 | 1.4 s |

### Agentic Navigation

All five pages achieved a score of **2/2** in Lighthouse's agentic navigation assessment.

### Optimization Highlights

- Average performance score of 99.2/100.
- Accessibility score of 100 across all pages.
- Best Practices score of 100 across all pages.
- SEO score of 100 across all pages.
- Total Blocking Time of 0 ms across all final tests.
- Largest Contentful Paint below 2.5 seconds across all pages.
- Cumulative Layout Shift below 0.1 across all pages.

These results were recorded in a local development environment using Lighthouse mobile audits in November 2026. Results may vary depending on network conditions, hardware, browser configuration, and hosting infrastructure.

Automated accessibility scores do not replace comprehensive manual accessibility testing.

## Key Features

### Semantic HTML5

The project emphasizes meaningful document structure through native HTML elements:

- `header`
- `nav`
- `main`
- `article`
- `section`
- `aside`
- `figure`
- `figcaption`
- `blockquote`
- `footer`
- `time`
- `picture`
- `source`
- `form`

Semantic elements improve document organization, accessibility, content interpretation, and maintainability.

### Accessibility

- Semantic document structure.
- Accessible navigation landmarks.
- Skip-to-content navigation.
- Descriptive alternative text.
- ARIA attributes where appropriate.
- Logical heading hierarchy.
- Accessible form labels.
- Native HTML5 form validation.
- Live regions for form feedback.
- Improved foreground and background color contrast.
- Breadcrumb navigation.

### Responsive Design

- Responsive page layouts.
- Flexible content containers.
- CSS Grid and Flexbox.
- Responsive typography.
- Adaptive image delivery.
- Desktop and mobile layouts.
- Consistent visual identity across pages.

### Performance Optimization

- Responsive images using `srcset` and `sizes`.
- Device-specific image delivery using `picture` and `source`.
- WebP image compression.
- Lazy loading for secondary images.
- High-priority loading for primary images.
- Explicit image dimensions.
- Asynchronous font stylesheet loading.
- Preconnect hints for external resources.
- Deferred JavaScript execution.
- Reduced render-blocking resources.
- Lightweight, framework-free architecture.

### Technical SEO

- Unique page titles.
- Page-specific meta descriptions.
- Semantic content hierarchy.
- Descriptive internal links.
- Language declaration.
- Responsive viewport configuration.
- Author metadata.
- Theme color metadata.
- Custom SVG favicon.
- Structured internal navigation.

### Forms

The project includes newsletter and contact form interfaces demonstrating:

- Native HTML5 input validation.
- Appropriate input types.
- Required fields.
- Accessible labels.
- Autocomplete attributes.
- JavaScript-based feedback.

Forms are implemented for demonstration purposes only. No personal information is transmitted or stored, and no backend service is connected.

## Project Structure

```text
atlas-editorial/
│
├── index.html
├── artigos.html
├── artigo.html
├── sobre.html
├── contato.html
│
├── CSS/
│   └── styles.css
│
├── JS/
│   └── main.js
│
├── assets/
│   ├── favicon.svg
│   └── images/
│
└── README.md
```

## Pages

| Page | Description |
|---|---|
| `index.html` | Editorial homepage with featured content, article previews, and newsletter interface. |
| `artigos.html` | Editorial article collection and content discovery. |
| `artigo.html` | Long-form editorial article with breadcrumbs, table of contents, quotations, and responsive images. |
| `sobre.html` | Project introduction, editorial identity, and core values. |
| `contato.html` | Contact interface with accessible form fields and validation. |

## Design System

The visual identity was developed around a minimalist editorial concept inspired by contemporary digital publications.

### Color Palette

| Color | Hex | Purpose |
|---|---|---|
| Warm Ivory | `#F7F5F0` | Main background |
| White | `#FFFFFF` | Content surfaces |
| Charcoal | `#252923` | Primary text |
| Terracotta | `#A54F35` | Accent color |
| Muted Green Gray | `#656A61` | Secondary text |
| Soft Gray | `#DCDED6` | Borders |
| Deep Terracotta | `#853D28` | Enhanced contrast |
| Dark Green Gray | `#454A42` | Enhanced text contrast |

### Typography

- **Playfair Display:** Editorial headings and display typography.
- **DM Sans:** Body text, navigation, and interface elements.

The combination creates a balance between traditional editorial typography and contemporary digital interfaces.

## Development Approach

The project followed an iterative development and optimization process:

1. Semantic HTML architecture.
2. Multi-page navigation.
3. Visual identity and design system.
4. Responsive CSS implementation.
5. JavaScript functionality.
6. Accessibility improvements.
7. Image and resource optimization.
8. Individual Lighthouse audits.
9. Performance validation.
10. Project documentation.

## Technical Challenges and Solutions

| Challenge | Solution |
|---|---|
| Oversized image resources | Responsive image delivery and WebP compression |
| Render-blocking font requests | Asynchronous font stylesheet loading |
| Missing favicon requests | Custom SVG favicon implementation |
| Insufficient color contrast | Targeted CSS contrast improvements |
| CSS resource loading errors | Corrected relative file paths |
| Slow primary image loading | Fetch priority and optimized image variants |
| Unnecessary secondary image loading | Native lazy loading |

The optimization process was guided by measurable Lighthouse results rather than visual changes alone.

## Running Locally

No package manager, build process, or external framework is required.

1. Clone or download the repository.
2. Open the project folder in Visual Studio Code.
3. Open `index.html` using the Live Server extension.

An internet connection is required to load externally hosted images and Google Fonts.

## Project Scope

ATLAS Editorial is a static front-end portfolio project.

It does not currently include:

- Backend services.
- Database integration.
- User authentication.
- Content management systems.
- Functional email delivery.

These features are outside the current project scope.

## Skills Demonstrated

- Semantic HTML5 development
- Front-end architecture
- Responsive web design
- Web accessibility
- Technical SEO
- Performance engineering fundamentals
- Image optimization
- Resource loading optimization
- Browser debugging
- Lighthouse auditing
- CSS architecture
- Vanilla JavaScript
- Technical documentation
- Git version control

## Image and Font Credits

- Photography: [Unsplash](https://unsplash.com/)
- Typography: [Google Fonts](https://fonts.google.com/)
- Performance auditing: [Google Lighthouse](https://developer.chrome.com/docs/lighthouse/)

## Author

**Graciela Yehezkeli**

Front-End Development Portfolio

Focused on accessible interfaces, semantic web architecture, performance optimization, and modern web technologies.

[GitHub Profile](https://github.com/gracyehez)

---

**ATLAS Editorial — Stories, Places & Perspectives**

Designed and developed as an independent front-end portfolio project.

© 2026 ATLAS Editorial.
