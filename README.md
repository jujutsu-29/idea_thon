# The Idea Board - Senior Full-Stack Developer Assessment

A modern, full-stack web application featuring a marketing landing page and a real-time collaborative idea board where users can anonymously share and upvote ideas.

## Table of Contents

- [Overview](#overview)
- [Architecture & Technical Choices](#architecture--technical-choices)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Quick Start with Docker](#quick-start-with-docker)
- [Local Development](#local-development)
- [API Documentation](#api-documentation)
- [Kubernetes Deployment](#kubernetes-deployment)
- [Project Structure](#project-structure)
- [Design Decisions & Trade-offs](#design-decisions--trade-offs)
- [Future Enhancements](#future-enhancements)

## Overview

This project demonstrates modern full-stack development practices with a focus on clean architecture, containerization, and user experience. The application consists of two main parts:

1. **Landing Page** - A responsive marketing site with hero section, features, and call-to-action
2. **Idea Board App** - A real-time collaborative platform for sharing and upvoting ideas anonymously

## Architecture & Technical Choices

### Frontend Architecture
- **Next.js 15 with App Router** - Leverages React Server Components for optimal performance
- **Tailwind CSS v4** - Modern utility-first styling with design tokens
- **SWR** - Client-side data fetching with automatic revalidation and polling for real-time updates

### Backend Architecture
- **Next.js API Routes** - Serverless API endpoints with TypeScript
- **PostgreSQL** - Robust relational database with proper indexing and constraints
- **Connection Pooling** - Efficient database connections using `pg` pool

### Infrastructure
- **Docker Multi-stage Builds** - Optimized production images (~150MB)
- **Docker Compose** - Single-command local development environment
- **Kubernetes Manifests** - Production-ready cloud-native deployment configuration

## Features

### Landing Page
- Fully responsive design (mobile-first approach)
- Hero section with compelling value proposition
- Four feature cards highlighting key benefits
- Clear call-to-action linking to the app
- Professional design with consistent branding

### Idea Board App
- **Anonymous Idea Submission** - Share ideas without authentication (max 280 characters)
- **Real-time Updates** - Automatic polling every 3 seconds for live feel
- **Upvoting System** - Democratic voting with instant feedback
- **Persistent Storage** - All ideas and votes stored in PostgreSQL
- **Character Counter** - Real-time validation with visual feedback
- **Responsive Design** - Optimized for desktop and mobile devices
- **Loading States** - Proper UX with spinners and disabled states

## Tech Stack

| Layer | Technology | Justification |
|-------|-----------|---------------|
| **Frontend** | Next.js 15, React 19 | Modern framework with excellent DX and performance |
| **Styling** | Tailwind CSS v4 | Rapid development with consistent design system |
| **State Management** | SWR | Automatic caching, revalidation, and polling |
| **Backend** | Next.js API Routes | Serverless architecture, TypeScript support |
| **Database** | PostgreSQL 16 | ACID compliance, robust indexing, production-ready |
| **ORM/Client** | Prisma | Type-safe database access and simplified migrations |
| **Containerization** | Docker, Docker Compose | Consistent environments, easy deployment |
| **Orchestration** | Kubernetes | Scalable, cloud-native deployment |

## Prerequisites

- **Docker** (v20.10+) and **Docker Compose** (v2.0+)
- **Node.js** (v20+) - Only for local development without Docker
- **Git** - For cloning the repository

## Quick Start with Docker

The entire application can be run with a single command:

```bash
# Clone the repository
git clone <repository-url>
cd idea-board-assessment

# Create a .env file from the example
cp .env.example .env

# Add your Neon DB connection string to the .env file

# Start the application
docker-compose up --build
```

That's it! The application will be available at:
- **Landing Page**: http://localhost:3000
- **Idea Board App**: http://localhost:3000/app
- **API**: http://localhost:3000/api/ideas

### What Happens Behind the Scenes

1. The Next.js application builds and starts.
2. Health checks ensure the service is ready.

### Stopping the Application

```bash
# Stop and remove containers
docker-compose down
```

## Local Development

For development without Docker:

```bash
# Install dependencies
npm install

# Create a .env file from the example
cp .env.example .env

# Add your Neon DB connection string to the .env file

# Run database migrations
npx prisma migrate dev

# Start development server
npm run dev
```

Visit http://localhost:3000 to see the application.

## API Documentation

### Base URL
```
http://localhost:3000/api
```

### Endpoints

#### 1. Get All Ideas
```http
GET /api/ideas
```

**Response:**
```json
[
  {
    "id": 1,
    "text": "Build a mobile app version",
    "upvotes": 5,
    "createdAt": "2025-01-15T10:30:00Z"
  }
]
```

#### 2. Create New Idea
```http
POST /api/ideas
Content-Type: application/json

{
  "text": "Your idea here (max 280 characters)"
}
```

**Response:**
```json
{
  "id": 2,
  "text": "Your idea here",
  "upvotes": 0,
  "createdAt": "2025-01-15T10:35:00Z"
}
```

**Validation:**
- Content is required
- Maximum 280 characters

#### 3. Upvote an Idea
```http
POST /api/ideas/:id/upvote
```

**Response:**
```json
{
  "id": 1,
  "text": "Build a mobile app version",
  "upvotes": 6,
  "createdAt": "2025-01-15T10:30:00Z"
}
```

### Error Responses

All endpoints return appropriate HTTP status codes:
- `200` - Success
- `201` - Created
- `400` - Bad Request (validation errors)
- `404` - Not Found
- `500` - Internal Server Error

## Kubernetes Deployment

For production deployment on Kubernetes:

### Prerequisites
- Kubernetes cluster (v1.25+)
- kubectl configured
- NGINX Ingress Controller
- cert-manager (for TLS)

### Deploy to Kubernetes

```bash
# Build and tag the Docker image
docker build -t ideaboard-app:latest .

# Apply Kubernetes manifests
kubectl apply -f kubernetes/secret.yaml
kubectl apply -f kubernetes/configmap.yaml
kubectl apply -f kubernetes/deployment.yaml
kubectl apply -f kubernetes/service.yaml
kubectl apply -f kubernetes/ingress.yaml

# Check deployment status
kubectl get pods
kubectl get services
kubectl get ingress
```

### Configuration

Update `kubernetes/ingress.yaml` with your domain:
```yaml
spec:
  tls:
  - hosts:
    - your-domain.com
  rules:
  - host: your-domain.com
```

Update `kubernetes/secret.yaml` with production credentials:
```yaml
stringData:
  DATABASE_URL: your-neon-db-connection-string
```

### Scaling

```bash
# Scale the application
kubectl scale deployment ideaboard-app --replicas=5

# Check status
kubectl get pods -l app=ideaboard
```

## Project Structure

```
idea-board-assessment/
├── app/
│   ├── api/
│   │   └── ideas/
│   │       ├── route.ts              # GET, POST /api/ideas
│   │       └── [id]/
│   │           └── upvote/
│   │               └── route.ts      # POST /api/ideas/:id/upvote
│   ├── app/
│   │   └── page.tsx                  # Idea Board App
│   ├── globals.css                   # Global styles & design tokens
│   ├── layout.tsx                    # Root layout
│   └── page.tsx                      # Landing page
├── components/
│   └── ui/                           # Reusable UI components
├── prisma/
│   └── schema.prisma               # Prisma schema
├── kubernetes/                       # Kubernetes manifests
│   ├── configmap.yaml
│   ├── deployment.yaml
│   ├── ingress.yaml
│   ├── secret.yaml
│   └── service.yaml
├── .dockerignore
├── .env.example                      # Environment variables template
├── .gitignore
├── docker-compose.yml                # Docker Compose configuration
├── Dockerfile                        # Multi-stage Docker build
├── next.config.mjs                   # Next.js configuration
├── package.json
├── README.md
└── tsconfig.json
```

## Design Decisions & Trade-offs

### 1. Next.js API Routes vs. Separate Backend
**Decision:** Used Next.js API Routes  
**Rationale:** Simplifies deployment, reduces infrastructure complexity, and provides excellent TypeScript support. For a project of this scope, a separate backend would be over-engineering.  
**Trade-off:** Less flexibility for polyglot services, but acceptable for this use case.

### 2. Polling vs. WebSockets
**Decision:** Implemented polling (5-second intervals)  
**Rationale:** Simpler implementation, easier to scale horizontally, and sufficient for the "live feel" requirement.  
**Trade-off:** Slightly higher server load, but more reliable and easier to debug than WebSockets.

### 3. No Authentication
**Decision:** Anonymous idea submission  
**Rationale:** Aligns with requirements and reduces friction for users.  
**Trade-off:** No user tracking or rate limiting per user. Could add IP-based rate limiting in production.

### 4. Prisma vs. Direct SQL
**Decision:** Used Prisma ORM  
**Rationale:** Type-safe database access, simplified migrations, and a more declarative schema definition.  
**Trade-off:** A bit more abstraction than raw SQL, but the developer experience benefits are worth it.

### 5. Multi-stage Docker Build
**Decision:** Implemented multi-stage builds  
**Rationale:** Reduces final image size by ~70%, improves security by excluding dev dependencies.  
**Trade-off:** Slightly longer build times, but worth it for production deployments.

### 6. Database Indexing
**Decision:** Added indexes on `createdAt` and `upvotes`  
**Rationale:** Optimizes common query patterns (sorting by date and popularity).  
**Trade-off:** Slightly slower writes, but negligible for this use case.

## Future Enhancements

If this were a production application, I would consider:

1. **Authentication & Authorization**
   - User accounts with OAuth (Google, GitHub)
   - Role-based access control
   - Rate limiting per user

2. **Enhanced Features**
   - Comments on ideas
   - Categories/tags for ideas
   - Search and filtering
   - Idea editing and deletion
   - User profiles and reputation system

3. **Performance Optimizations**
   - Redis caching layer
   - CDN for static assets
   - Database read replicas
   - WebSocket implementation for true real-time updates

4. **Monitoring & Observability**
   - Application Performance Monitoring (APM)
   - Error tracking (Sentry)
   - Logging aggregation (ELK stack)
   - Metrics and dashboards (Prometheus + Grafana)

5. **Testing**
   - Unit tests (Jest)
   - Integration tests (Playwright)
   - E2E tests
   - Load testing (k6)

6. **CI/CD Pipeline**
   - Automated testing
   - Automated deployments
   - Blue-green deployments
   - Canary releases

7. **Security Enhancements**
   - Rate limiting
   - CSRF protection
   - Content moderation
   - SQL injection prevention (already using parameterized queries)
   - XSS protection (React handles this)

## License

This project was created for the Senior Full-Stack Developer Assessment.

---

**Built with:** Next.js, React, TypeScript, Tailwind CSS, PostgreSQL, Docker, and Kubernetes

**Time Investment:** ~8-10 hours

**Contact:** [Your contact information]
