# 🏡 RentEase Pro – Premium Property Rental Management Platform

RentEase Pro is a luxury Property Rental Management System built using a Next.js frontend (Tailwind CSS, Framer Motion, Lucide) and a Spring Boot 3 backend (Spring Security, JWT, JPA, WebSockets, Redis, and MySQL).

---

## Key Features

1. **Luxury Design Aesthetics**: Glassmorphic, modern, and minimalistic components running smoothly on light and dark modes.
2. **Dynamic Hero & Filters**: Auto-sliding property showcase accompanied by city, budget, beds, and date filtering search controls.
3. **Property Details Hub**: Interactive 360° virtual panoramas, custom video player tours, Leaflet maps, and verified tenant review submission panels.
4. **Smart Dashboards**:
   - **Tenant**: Track booking invoices, signed digital lease contracts, payment histories, and file maintenance/repair tickets.
   - **Owner**: Monitor monthly revenue metrics via custom responsive SVG line graphs, process booking request cues, check active rental statuses, and propose new listings.
   - **Admin**: Audit user roles, review property listing proposals, verify owner accounts, and explore ecosystem charts.
5. **Real-time Live Chat**: Simulated direct tenant-to-host messaging drawers and interactive support agent widgets.
6. **AI Recommendations**: Simulated neural matchmaker recommending top tier listings.

---

## Technology Stack

- **Frontend**: Next.js 15+ (App Router), React 19, TypeScript, Tailwind CSS, Framer Motion, Lucide Icons.
- **Backend**: Spring Boot 3, Spring Security (JWT authentication), JPA Hibernate, WebSockets.
- **Data Stores**: MySQL 8.0, Redis Cache.
- **Environment**: Docker, Docker Compose.

---

## Local Launch Instructions

### Prerequisites
- Docker & Docker Compose installed.
- (Or) Node.js v18+ and Java JDK 17+ installed.

### Setup and Start with Docker

To build and run all services (Frontend, Backend, MySQL, Redis) in unified containers:

```bash
docker-compose up --build
```

- **Frontend client**: [http://localhost:3000](http://localhost:3000)
- **Backend API**: [http://localhost:8080](http://localhost:8080)

---

## Architectural Breakdown

```mermaid
graph TD
    User[Web Client Browser] -->|HTTP / WebSocket| NextJS[Next.js Frontend - Port 3000]
    NextJS -->|REST API Requests| SpringBoot[Spring Boot Backend - Port 8080]
    SpringBoot -->|Authentication Filters| SpringSecurity[Spring Security / JWT]
    SpringBoot -->|JPA Queries| MySQL[(MySQL Database - Port 3306)]
    SpringBoot -->|Caching / Session| Redis[(Redis Storage - Port 6379)]
```
