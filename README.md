# Ambika Methre — Full Stack Portfolio

Dynamic portfolio site. **React (Vite) + Spring Boot + MySQL.**

```
portfolio-fullstack/
├── backend/      Spring Boot REST API (Java 17, Spring Data JPA, MySQL)
└── frontend/     React + Vite UI
```

The frontend pulls every section (profile, skills, experiences, projects, education, certifications) from the backend on load. The contact form posts messages to MySQL.

## Prerequisites

- Java 21
- Maven 3.8+
- Node.js 18+
- MySQL 8 running locally on port 3306 (user `root`, password `root`, or override)

## 1. Backend — Spring Boot

The DB `portfolio_db` is created automatically on first connect. Tables are auto-generated from JPA entities, and `DataSeeder` populates them with resume data on first run.

```bash
cd backend
mvn spring-boot:run
```

API runs at **http://localhost:8080/api**.

### Override DB credentials (optional)

Edit `backend/src/main/resources/application.properties`:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/portfolio_db?createDatabaseIfNotExist=true
spring.datasource.username=YOUR_USER
spring.datasource.password=YOUR_PASS
```

### REST endpoints

| Method | Path                        | Description |
|--------|-----------------------------|-------------|
| GET    | /api/v1/profile             | About + hero stats |
| GET    | /api/v1/skills              | Skill categories with skills |
| GET    | /api/v1/experiences         | Work history with project bullets |
| GET    | /api/v1/projects            | Featured projects |
| GET    | /api/v1/education           | Education list |
| GET    | /api/v1/certifications      | Certifications list |
| POST   | /api/v1/contact             | Submit contact form (saves to MySQL) |

## 2. Frontend — React (Vite)

```bash
cd frontend
npm install
npm run dev
```

Open **http://localhost:5173**.

Vite proxies `/api/*` to the Spring Boot server, so no extra config is needed in dev.

### Build for production

```bash
npm run build      # outputs to frontend/dist
npm run preview    # serves the built bundle
```

## How dynamic data flows

1. On mount, `App.jsx` calls all six GET endpoints in parallel via `src/api.js`.
2. Each section component (`Hero`, `About`, `Skills`, `Experience`, `Projects`, `Education`, `Contact`, `Footer`) receives its slice as props.
3. Contact form `POST`s JSON to `/api/v1/contact`. The backend validates with Bean Validation and persists a `ContactMessage` row.

## Editing your data

- **Quick edits**: change `backend/src/main/java/com/ambika/portfolio/config/DataSeeder.java`, drop the existing tables (or just `contact_message` to keep it), restart — the seeder repopulates only when each table is empty.
- **Live edits**: connect to MySQL and `UPDATE`/`INSERT` rows directly. The frontend will pick them up on next page load.
- **New section data**: add a new entity, repository, controller endpoint, then a React component that consumes it.

## Tech stack (sourced from the resume)

- **Backend**: Java 21, Spring Boot 3.3, Spring Data JPA, Hibernate, REST APIs, Bean Validation
- **Frontend**: React 18, Vite, vanilla CSS
- **Database**: MySQL
- **Cloud-ready**: deployable to AWS EC2 + RDS, with the React bundle on S3 / CloudFront
