# K-Style Hub - K-POP Fashion Discovery Platform

## Overview

K-Style Hub is a modern web application for discovering and shopping K-POP fashion inspired by favorite idols. The platform features AI-powered recommendations, product discovery, outfit collections, and shopping cart functionality. Built with a modern tech stack focusing on performance, user experience, and maintainability.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Styling**: Tailwind CSS with custom K-POP themed color palette
- **UI Components**: Radix UI primitives with shadcn/ui component library
- **State Management**: TanStack React Query for server state, React hooks for local state
- **Routing**: Wouter for lightweight client-side routing
- **Build Tool**: Vite for fast development and optimized production builds

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **Database**: PostgreSQL with Drizzle ORM
- **Database Provider**: Neon Database serverless PostgreSQL
- **Session Management**: Session-based authentication using headers
- **API Design**: RESTful API endpoints with consistent JSON responses

### Data Layer
- **ORM**: Drizzle ORM for type-safe database interactions
- **Schema**: Shared TypeScript types between frontend and backend
- **Validation**: Zod for runtime type validation and schema parsing
- **Storage**: Dual implementation with in-memory storage for development and PostgreSQL for production

## Key Components

### Database Schema
- **Products**: Core product catalog with category, idol, event, pricing, and metadata
- **Outfits**: Curated outfit collections linking multiple products
- **Cart Items**: User shopping cart with session-based persistence
- **Wishlist Items**: User wishlist functionality with session tracking

### API Endpoints
- **Products API**: CRUD operations with filtering by category, idol, event, and price range
- **Outfits API**: Featured outfit collections with trending/live/popular status
- **Cart API**: Session-based cart management (add, update, remove, clear)
- **Wishlist API**: Session-based wishlist management
- **Recommendations API**: AI-powered product recommendations

### Frontend Components
- **Header**: Navigation with search, wishlist, and cart indicators
- **Hero Section**: Landing page with gradient background and call-to-action
- **AI Recommendations**: Machine learning powered product suggestions
- **Featured Outfits**: Curated outfit collections with status badges
- **Product Discovery**: Filterable product grid with search capabilities
- **Product Cards**: Reusable product display components with wishlist/cart actions
- **Floating Cart**: Fixed cart button with item count indicator

## Data Flow

### User Session Management
1. Session ID generated on first visit and stored in localStorage
2. Session ID sent with all cart/wishlist requests via x-session-id header
3. Server associates cart/wishlist items with session ID
4. Persistent across browser sessions until localStorage cleared

### Product Discovery Flow
1. User applies filters (category, idol, event, price range)
2. Frontend constructs query parameters and sends to /api/products
3. Backend filters products using Drizzle ORM queries
4. Results cached by React Query for performance
5. Product cards rendered with interactive elements

### Shopping Cart Flow
1. Add to cart triggers API call with product ID and quantity
2. Server validates product exists and creates cart item
3. Cart count updated via React Query cache invalidation
4. Floating cart button reflects current item count
5. Cart persists across page refreshes via session

## External Dependencies

### UI and Styling
- **@radix-ui/***: Accessible UI primitives for complex components
- **tailwindcss**: Utility-first CSS framework with custom theme
- **class-variance-authority**: Type-safe component variants
- **lucide-react**: Icon library for consistent iconography

### Data and State Management
- **@tanstack/react-query**: Server state management and caching
- **drizzle-orm**: Type-safe SQL query builder and ORM
- **@neondatabase/serverless**: Serverless PostgreSQL client
- **zod**: Schema validation and type inference

### Development Tools
- **vite**: Fast build tool with HMR and optimizations
- **typescript**: Static type checking and developer experience
- **wouter**: Lightweight routing library
- **react-hook-form**: Form state management with validation

## Deployment Strategy

### Development Environment
- **Vite Dev Server**: Hot module replacement for fast development
- **Express Middleware**: API routes served alongside frontend
- **In-Memory Storage**: Quick development without database setup
- **Environment Variables**: DATABASE_URL for production database connection

### Production Build
- **Frontend**: Vite builds optimized static assets to dist/public
- **Backend**: esbuild bundles server code to dist/index.js
- **Database**: Drizzle migrations applied via drizzle-kit push
- **Deployment**: Single Node.js process serving both API and static files

### Database Deployment
- **Schema Migrations**: Managed through Drizzle Kit
- **Connection Pooling**: Handled by Neon Database serverless architecture
- **Environment Configuration**: DATABASE_URL environment variable required
- **Fallback Storage**: In-memory storage when database unavailable

## Changelog
- July 06, 2025. Initial setup

## User Preferences

Preferred communication style: Simple, everyday language.