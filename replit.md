# DLL Solutions Website

## Overview

This is a modern, futuristic one-page website for DLL Solutions, a technology company specializing in IT services. The application is built as a full-stack web application using React on the frontend, Express.js on the backend, with PostgreSQL database integration via Drizzle ORM. The design features a dark, tech-focused aesthetic with blue and green color schemes, smooth animations, and responsive design.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Styling**: Tailwind CSS with custom CSS variables for theming
- **UI Components**: Radix UI primitives with shadcn/ui component library
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query (React Query) for server state management
- **Form Handling**: React Hook Form with Zod validation
- **Animations**: Framer Motion for smooth transitions and scroll-triggered animations
- **Build Tool**: Vite for fast development and optimized builds

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **Database ORM**: Drizzle ORM for type-safe database operations
- **Database**: PostgreSQL (configured for Neon serverless)
- **Validation**: Zod schemas shared between frontend and backend
- **Development**: Hot Module Replacement (HMR) via Vite integration

### Design System
- **Color Scheme**: Dark theme with custom CSS variables for consistent theming
- **Typography**: Inter font for body text, Orbitron for headings and logos
- **Custom Colors**: 
  - Primary Blue: `hsl(207, 100%, 50%)`
  - Primary Green: `hsl(145, 100%, 40%)`
  - Accent Cyan: `hsl(180, 100%, 50%)`
  - Accent Neon: `hsl(92, 100%, 55%)`

## Key Components

### Page Sections
1. **Hero Section**: Landing area with animated logo, particles background, and call-to-action
2. **About Section**: Company history timeline with statistics
3. **Services Section**: Six service cards with hover effects and gradients
4. **Portfolio Section**: Client showcase with testimonials
5. **Contact Section**: Contact form with social media links
6. **Footer**: Company information and additional links

### Core Features
- **Contact Form**: Validates and stores contact messages in database
- **Responsive Design**: Mobile-first approach with breakpoint-specific layouts
- **Smooth Scrolling**: Navigation with smooth scroll to sections
- **Particle Animation**: Custom particle system for visual enhancement
- **Intersection Observer**: Triggers animations when elements enter viewport
- **Progress Indicator**: Shows scroll progress in navigation

### Database Schema
- **Contact Messages Table**: Stores form submissions with fields for name, email, phone, message, and timestamp
- **Users Table**: Basic user structure (currently for future authentication)

## Data Flow

1. **Frontend Form Submission**: User fills contact form → React Hook Form validates → TanStack Query mutation sends to API
2. **Backend Processing**: Express route receives request → Zod validates data → Drizzle ORM inserts to database
3. **Response Handling**: Success/error responses trigger toast notifications → Form resets on success
4. **Data Fetching**: Admin endpoints available for retrieving contact messages

## External Dependencies

### Key Libraries
- **UI/UX**: Radix UI, Framer Motion, Embla Carousel
- **Database**: Drizzle ORM, @neondatabase/serverless
- **Forms**: React Hook Form, @hookform/resolvers
- **Validation**: Zod, drizzle-zod
- **Icons**: Lucide React, React Icons (for social media)
- **Utilities**: clsx, class-variance-authority, date-fns

### Development Tools
- **Build**: Vite, esbuild for production builds
- **TypeScript**: Full type safety across frontend and backend
- **ESM**: Modern ES modules throughout the codebase

## Deployment Strategy

### Build Process
- **Frontend**: Vite builds optimized React application to `dist/public`
- **Backend**: esbuild bundles Express server to `dist/index.js`
- **Database**: Drizzle migrations in `migrations/` directory

### Environment Configuration
- **Database URL**: Configured via `DATABASE_URL` environment variable
- **Development**: Hot reload with Vite middleware integration
- **Production**: Serves static files and API routes from single Express server

### Hosting Requirements
- Node.js environment supporting ES modules
- PostgreSQL database (Neon serverless recommended)
- Static file serving capability for built React app

The application follows modern web development practices with a focus on performance, type safety, and user experience. The architecture supports easy scaling and maintenance while providing a smooth, interactive user interface that aligns with DLL Solutions' futuristic brand identity.