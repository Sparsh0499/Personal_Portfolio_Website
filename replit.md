# Portfolio Website - Sparsh Shah

## Overview

This is a professional portfolio website for Sparsh Shah, a Software Engineer II with 3+ years of experience specializing in backend systems, data pipelines, and cloud-native solutions. The portfolio showcases his expertise in Java, Spring Boot, PostgreSQL, and other modern technologies through a clean, modern design inspired by developer portfolios from Linear, Vercel, and GitHub.

The application is built as a full-stack web application with a React frontend and Express.js backend, featuring a portfolio structure with pages for home, about, experience, projects, writing, and contact. The site includes a contact form with server-side handling, responsive design with light/dark theme support, and SEO optimization.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **Routing**: Client-side routing implemented with Wouter for lightweight navigation
- **UI Components**: Built on shadcn/ui component library with Radix UI primitives for accessibility
- **Styling**: Tailwind CSS with custom design system including Inter and JetBrains Mono fonts
- **State Management**: TanStack Query (React Query) for server state management and API data fetching
- **Form Handling**: React Hook Form with Zod validation for type-safe form schemas
- **Theme System**: Custom theme provider supporting light/dark mode with system preference detection

### Design System
- **Color Palette**: Modern neutral colors with blue accents and professional green highlights
- **Typography**: Inter for UI text, JetBrains Mono for code snippets
- **Layout**: Responsive design with consistent spacing using Tailwind utilities
- **Components**: Reusable components including Navigation, Hero, ProjectCard, Timeline, BlogList, and ContactForm
- **Interactions**: Subtle hover effects and smooth transitions with reduced motion support

### Backend Architecture
- **Server Framework**: Express.js with TypeScript for API endpoints
- **Development Setup**: Vite middleware integration for hot module replacement in development
- **API Design**: RESTful endpoints for contact form submission and data retrieval
- **Validation**: Zod schemas for request validation and type safety
- **Storage Layer**: Abstracted storage interface supporting both in-memory and database implementations

### Data Storage
- **Database**: PostgreSQL configured with Neon Database serverless
- **ORM**: Drizzle ORM for type-safe database operations and migrations
- **Schema Design**: Contact submissions table with proper validation and timestamps
- **Migration Management**: Drizzle Kit for database schema migrations and version control

### Content Management
- **Static Content**: Site configuration stored in JSON format for easy updates
- **Blog Posts**: Prepared for MDX integration for technical writing content
- **Project Data**: Structured project information with technology stacks and links
- **SEO Metadata**: Dynamic meta tags, OpenGraph cards, and JSON-LD structured data

## External Dependencies

### Core Dependencies
- **React Ecosystem**: React 18, React DOM, React Hook Form, TanStack Query
- **UI Library**: Radix UI primitives, shadcn/ui components, Lucide React icons
- **Styling**: Tailwind CSS, class-variance-authority for component variants
- **Utilities**: clsx for conditional classes, date-fns for date manipulation

### Backend Services
- **Database**: Neon Database (PostgreSQL serverless) via @neondatabase/serverless
- **ORM**: Drizzle ORM with PostgreSQL dialect for database operations
- **Session Storage**: connect-pg-simple for PostgreSQL-based session management

### Development Tools
- **Build System**: Vite with React plugin and TypeScript support
- **Code Quality**: TypeScript for type safety, ESLint and Prettier for code formatting
- **Development**: Replit-specific plugins for error overlays and cartographer integration

### Font Services
- **Typography**: Google Fonts API for Inter and JetBrains Mono font families
- **Performance**: Preconnect hints for font loading optimization

### Deployment Platform
- **Hosting**: Configured for Replit Deployments with Autoscale capability
- **Environment**: Node.js runtime with production build optimization
- **Assets**: Static file serving with public directory for images and documents

### Analytics & SEO
- **SEO Tools**: Dynamic meta tag generation, sitemap.xml, robots.txt
- **Structured Data**: JSON-LD implementation for Person and WebSite schemas
- **Performance**: Image optimization, lazy loading, and prefetch strategies