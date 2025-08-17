# CodeLeap - Interactive Coding Platform

## Overview

CodeLeap is a next-generation web-based coding platform inspired by Duolingo, Notion, and Replit. It combines an interactive learning environment with professional development tools, featuring an AI-powered assistant, real-time collaboration, and seamless deployment capabilities. The platform gamifies the coding experience with XP points, levels, streaks, and achievements while providing a comprehensive workspace for building and deploying projects.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool
- **UI Library**: Radix UI components with custom Tailwind CSS styling
- **State Management**: TanStack Query for server state management and caching
- **Routing**: Wouter for lightweight client-side routing
- **Styling**: Tailwind CSS with custom design tokens inspired by Duolingo's color palette
- **Form Handling**: React Hook Form with Zod for validation
- **Code Editor**: Monaco Editor for syntax highlighting and intelligent code editing

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Database ORM**: Drizzle ORM with PostgreSQL dialect
- **Session Management**: Express sessions with PostgreSQL store for persistence
- **Authentication**: Replit OAuth integration with OpenID Connect
- **API Design**: RESTful endpoints with proper error handling and request validation

### Data Storage Solutions
- **Primary Database**: PostgreSQL (configured for Neon serverless)
- **Session Storage**: PostgreSQL table for session persistence
- **Schema Management**: Drizzle migrations for version control
- **Data Models**: Users, projects, chat messages, team members, deployments, and sessions

### Authentication and Authorization
- **OAuth Provider**: Replit OpenID Connect integration
- **Session Strategy**: Server-side sessions with secure cookie storage
- **Authorization Pattern**: Route-level protection with user context injection
- **Security Features**: CSRF protection, secure session cookies, and request validation

### External Service Integrations
- **AI Services**: OpenRouter API for multi-model AI assistance (ChatGPT, Gemini, etc.)
- **Deployment Platforms**: Integration ready for Vercel, Netlify, and GitHub Pages
- **Database Hosting**: Neon PostgreSQL serverless database
- **Development Tools**: Replit-specific plugins for development environment integration

### Component Architecture
- **Layout System**: Sidebar navigation with responsive topbar and main content area
- **UI Components**: Modular design system with consistent styling and behavior
- **State Management**: Centralized query client with optimistic updates and error handling
- **Code Workspace**: Resizable panels with file explorer, editor, preview, and terminal
- **Real-time Features**: Chat interface with AI assistant and conversation history

## External Dependencies

- **@neondatabase/serverless**: PostgreSQL database connection for serverless environments
- **drizzle-orm**: Type-safe database operations and schema management
- **@tanstack/react-query**: Server state management and caching
- **@radix-ui/***: Accessible UI component primitives
- **tailwindcss**: Utility-first CSS framework for styling
- **react-hook-form**: Form state management and validation
- **@hookform/resolvers**: Form validation integration with Zod
- **zod**: Runtime type validation and schema definition
- **wouter**: Lightweight client-side routing
- **monaco-editor**: Code editor with syntax highlighting and IntelliSense
- **passport**: Authentication middleware for Express
- **openid-client**: OpenID Connect client for Replit OAuth
- **express-session**: Session management for Express applications
- **connect-pg-simple**: PostgreSQL session store adapter