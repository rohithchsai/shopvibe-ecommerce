# 🛍 ShopVibe - E-Commerce Application

A full-stack e-commerce application built with **Spring Boot** (backend) and **Angular** (frontend).

---

## 🚀 Quick Start

### Option 1: Run Locally (Recommended for Development)

#### Prerequisites
- Java 17+
- Maven 3.8+
- Node.js 18+
- npm 9+

#### Backend
```bash
cd backend
mvn spring-boot:run
```
Backend starts at: http://localhost:8080

#### Frontend
```bash
cd frontend
npm install --legacy-peer-deps
npm start
```
Frontend starts at: http://localhost:4200

---

### Option 2: Docker (Full Stack)

#### Prerequisites
- Docker
- Docker Compose

```bash
# From project root
docker-compose up --build
```
- Frontend: http://localhost:4200
- Backend API: http://localhost:8080
- H2 Console: http://localhost:8080/h2-console

---

## 👤 Default Credentials

| Role  | Username | Password  |
|-------|----------|-----------|
| Admin | admin    | admin123  |
| User  | user     | user123   |

---

## 📁 Project Structure

```
ecommerce/
├── backend/                    # Spring Boot Application
│   ├── src/main/java/com/ecommerce/
│   │   ├── config/             # Security Config
│   │   ├── controller/         # REST Controllers
│   │   ├── dto/                # Data Transfer Objects
│   │   ├── entity/             # JPA Entities
│   │   ├── repository/         # JPA Repositories
│   │   ├── security/           # JWT + UserDetails
│   │   └── service/            # Business Logic
│   └── src/main/resources/
│       └── application.yml     # App Configuration
├── frontend/                   # Angular Application
│   └── src/app/
│       ├── core/               # Guards, Interceptors, Services, Models
│       ├── features/           # Pages: home, auth, products, cart, admin
│       └── shared/             # Navbar, Footer
└── docker-compose.yml
```

---

## 🔌 API Endpoints

### Public Endpoints
| Method | URL | Description |
|--------|-----|-------------|
| POST | /api/auth/login | Login |
| POST | /api/auth/register | Register |
| GET | /api/products | List products |
| GET | /api/products/{id} | Product detail |
| GET | /api/products/featured | Featured products |
| GET | /api/products/category/{id} | By category |
| GET | /api/products/search?q= | Search |
| GET | /api/categories | List categories |

### Admin Endpoints (require ADMIN role)
| Method | URL | Description |
|--------|-----|-------------|
| GET/POST | /api/admin/products | List / Create |
| PUT/DELETE | /api/admin/products/{id} | Update / Delete |
| GET/POST | /api/admin/categories | List / Create |
| PUT/DELETE | /api/admin/categories/{id} | Update / Delete |
| GET | /api/admin/users | List users |
| DELETE | /api/admin/users/{id} | Delete user |
| PATCH | /api/admin/users/{id}/toggle | Toggle status |

---

## 🛠 Tech Stack

### Backend
- Spring Boot 3.2
- Spring Security + JWT
- Spring Data JPA
- H2 In-Memory Database
- Lombok
- Maven

### Frontend
- Angular 17 (Standalone Components)
- TypeScript
- CSS3 (Custom Design)
- Google Fonts (Playfair Display + DM Sans)

---

## 📝 Notes
- The H2 database is in-memory — data resets on restart
- To use persistent storage, change the datasource in `application.yml` to PostgreSQL/MySQL
- Sample data (12 products, 5 categories, 2 users) is loaded on startup
