# Copilot Instructions for CSC Control System

<!-- Use this file to provide workspace-specific custom instructions to Copilot. For more details, visit https://code.visualstudio.com/docs/copilot/copilot-customization#_use-a-githubcopilotinstructionsmd-file -->

## Project Overview
This is a comprehensive management system for CSC - Centro de Soluções Conectadas do IFMS – Ponta Porã (Center of Connected Solutions).

## Key Features
- **Authentication System**: Multi-level access (admin, bolsista, visitante)
- **Project Management**: Full project lifecycle with PDF uploads
- **Budget Control**: Multi-supplier comparison system
- **Student/Scholar Management**: Complete registration and tracking
- **QR Code Attendance**: Real-time check-in/check-out system
- **Equipment/Room Booking**: Scheduling system with approval workflow
- **Inventory Management**: Materials and equipment tracking
- **Reporting System**: Comprehensive PDF/Excel exports

## Technology Stack
- **Frontend**: Next.js 15 with TypeScript and Tailwind CSS
- **Backend**: Next.js API Routes
- **Database**: Prisma ORM with PostgreSQL
- **Authentication**: NextAuth.js
- **File Upload**: Integration with cloud storage
- **QR Codes**: QR code generation and scanning
- **PDF Generation**: PDF reports and exports

## Code Style Guidelines
- Use TypeScript for all files
- Follow Next.js 15 App Router conventions
- Use Tailwind CSS for styling
- Implement proper error handling
- Use React Server Components where appropriate
- Follow accessibility best practices
- Implement proper form validation
- Use proper loading states and error boundaries

## Database Schema Considerations
- User roles: admin, bolsista, visitante
- Projects with associated students and materials
- Time tracking with QR code integration
- Budget comparison system
- Equipment and room scheduling
- Comprehensive audit trails

## Security Requirements
- Proper authentication and authorization
- Input validation and sanitization
- File upload security
- Rate limiting for API endpoints
- Secure QR code generation and validation
