# Replit.md

## Overview

This is a University of Texas at Arlington Cybersecurity Bootcamp landing page application built as a full-stack web application. The project showcases a marketing website for UTA's cybersecurity program with comprehensive information about courses, instructors, career opportunities, and an admissions process. The application features a React frontend with a Node.js/Express backend that handles lead request submissions from prospective students.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **UI Components**: Shadcn/UI component library built on Radix UI primitives
- **Styling**: Tailwind CSS with CSS custom properties for theming
- **Routing**: Wouter for client-side routing (lightweight alternative to React Router)
- **State Management**: TanStack Query (React Query) for server state management
- **Form Handling**: React Hook Form with Zod validation for type-safe form validation

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **API Design**: RESTful API endpoints for lead request management
- **Data Validation**: Zod schemas shared between client and server for type safety
- **Storage**: In-memory storage implementation with interface for future database integration
- **Development**: Vite integration for hot module replacement in development

### Data Storage Solutions
- **Current**: In-memory storage using Map data structures for development/demo purposes
- **Future Ready**: Drizzle ORM configured for PostgreSQL with Neon Database serverless
- **Schema**: Defined database tables for users and lead requests with proper relationships

### Authentication and Authorization
- **Current**: No authentication implemented (lead submission is public)
- **Future Ready**: User schema exists for potential authentication implementation
- **Session Management**: Express session configuration present for future use

### Component Architecture
- **Design System**: Modular component structure following atomic design principles
- **Reusability**: Shared UI components with consistent styling and behavior
- **Accessibility**: Radix UI primitives ensure WCAG compliance out of the box
- **Responsive Design**: Mobile-first approach with Tailwind's responsive utilities

## External Dependencies

### Database Services
- **Neon Database**: Serverless PostgreSQL configured via `@neondatabase/serverless`
- **Drizzle ORM**: Type-safe database queries and schema management
- **Migration System**: Drizzle Kit for database schema migrations

### UI and Styling
- **Radix UI**: Comprehensive set of accessible React components
- **Tailwind CSS**: Utility-first CSS framework with custom design tokens
- **Lucide React**: Modern icon library for consistent iconography
- **Google Fonts**: Custom typography using Manrope and other font families

### Development Tools
- **TypeScript**: Full type safety across frontend and backend
- **Vite**: Fast build tool with HMR and development server
- **ESBuild**: Fast JavaScript bundler for production builds
- **PostCSS**: CSS processing for Tailwind and autoprefixer

### Third-Party Integrations
- **Font Awesome**: Icon library for additional icons not covered by Lucide
- **External Assets**: CDN-hosted images and assets for university branding
- **Analytics Ready**: Structure supports Google Analytics or similar tracking

### Form and Validation
- **React Hook Form**: Performance-optimized form library
- **Zod**: Runtime type validation shared between client and server
- **Hookform Resolvers**: Integration between React Hook Form and Zod

The architecture emphasizes type safety, developer experience, and scalability while maintaining a clean separation of concerns between presentation, business logic, and data management layers.