# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

RadixHR website - A Nuxt.js 2.15.8 static site for HR software marketing, targeting Dubai/UAE market.

## Essential Commands

### Development

```bash
npm run dev          # Start dev server on localhost:3000
npm run build        # Build for production
npm run generate     # Generate static site (outputs to dist/)
npm run start        # Start production server
```

### Code Quality

```bash
npm run lint         # Check ESLint and Prettier issues
npm run lintfix      # Auto-fix linting issues
```

## Architecture

### Tech Stack

- **Framework**: Nuxt.js 2.15.8 (Vue 2.6.14 with Options API)
- **TypeScript**: Full support with strict mode
- **Styling**: Tailwind CSS 3.3.5 (JIT mode) + custom CSS variables
- **Build Target**: Static site generation (dist/ directory)

### Key Directories

- `pages/`: File-based routing (blogs/, product/, individual pages)
- `components/`: Organized by feature (Navbar/, home/, product/, ux/, whyRadixHr/)
- `assets/`: Images, icons, SVGs organized by type
- `styles/`: CSS files with brand variables (--primary-color: #703a95)

### Important Configuration

- **nuxt.config.js**: SEO meta tags, PWA settings, modules, custom build directory
- **tailwind.config.js**: Custom color system and typography
- **tsconfig.json**: ES2018 target, path aliases configured

### Code Style

- 2-space indentation
- Single quotes for strings
- No semicolons
- LF line endings
- Prettier formatting enforced

## Development Guidelines

### Component Creation

- Check existing components in the same directory for patterns
- Use TypeScript for new components
- Follow existing naming conventions (PascalCase for components)
- Utilize Tailwind classes with custom CSS variables for brand colors

### Routing

- Pages automatically create routes from `pages/` directory
- Dynamic routes use underscore prefix (e.g., `_id.vue`)
- Blog posts are in `pages/blogs/` as individual Vue files

## Notes

- No testing framework currently configured
- Vuex store present but unused
- Google Analytics ID: G-4XH1GEVBH0
- Static generation ready for any hosting provider

## Design Guidelines 

### Styling

- **ALWAYS use Tailwind CSS utility classes for all frontend styling**
- Primary: Tailwind utility classes (required for all new components)
- **Brand colors - USE THESE BY DEFAULT** (unless user specifically requests different colors):
  - Primary: `#703a95` (--primary-color)
  - Primary Dark: `#532b6e` (--primary-dark) 
  - Primary Light: `#f1ebf4` (--primary-light)
  - Gray: `#f1f1f1` (--gary-color)
  - Light Gray: `#f5f5f5` (--light-gray-color)
- **Text Gradients for titles and highlights**: Use `#703a95` to `#9700ff` for important text elements
- **Color Usage Rules**:
  - ALWAYS use shades of primary colors or secondary colors when designing UI
  - For backgrounds needing lighter primary tones, use variations of the primary color
  - NEVER use colors unrelated to primary or secondary brand colors
  - Stick to the primary color palette and its variations only
- Access via Tailwind classes: `text-primary`, `bg-primary`, `border-primary` etc.
- Fonts: 'Asap' (body), 'Rubik' (headers), 'JetBrains Mono' (code)
- Avoid inline styles or custom CSS unless absolutely necessary

### Images and Assets

- Store in appropriate `assets/` subdirectory
- WebP format preferred for optimization
- Import using `~/assets/` alias in components
