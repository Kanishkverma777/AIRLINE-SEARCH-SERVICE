# Airline Flights & Search Service

A RESTful backend microservice for managing airline infrastructure—**Airplanes**, **Cities**, **Airports**, **Flights**, and **Seats**—built with **Node.js**, **Express 5**, **Sequelize ORM**, and **MySQL**.

This service acts as the core **Flights & Inventory Service** in a multi-service Airline Booking architecture alongside the Booking and Auth microservices.

---

## Microservices Ecosystem

| Service | Repository | Responsibility |
| :--- | :--- | :--- |
| **Flights & Search Service** *(this repo)* | [`AIRLINE-SERVICE`](https://github.com/Kanishkverma777/AIRLINE-SERVICE.git) | Manages airplanes, cities, airports, flight schedules, flight search/filtering/sorting, seat definitions, and remaining seat inventory updates. |
| **Airline Booking Service** | [`AIRLINE-BOOKING-SERVICE`](https://github.com/Kanishkverma777/AIRLINE-BOOKING-SERVICE) | Handles ticket reservations/bookings and communicates with this service to verify flight details and update remaining seats (`PATCH /api/v1/flights/:id/seats`). |
| **Airline Auth Service** | [`AIRLINE-AUTH-SERVICE`](https://github.com/Kanishkverma777/AIRLINE-AUTH-SERVICE.git) | Manages user registration, authentication, authorization, and access control across the platform. |

![Microservices Architecture & Request Data Flow](./docs/architecture-flowchart.svg)

---

## Architecture & Directory Breakdown

The codebase follows a **layered MVC + Service-Repository** pattern inside `src/`:

| Folder | Role |
| :--- | :--- |
| `src/config/` | Environment (`PORT`), Winston logger (`combined.log`), and local DB `config.json`. |
| `src/routes/` | Versioned API routers (`/api/v1`, `/api/v2`). |
| `src/middleware/` | Request validation checks before controllers run. |
| `src/controllers/` | Parses HTTP requests and sends formatted JSON responses. |
| `src/services/` | Business logic, flight filters/sorting, and error handling (`AppError`). |
| `src/repositories/` | Sequelize data access (`CrudRepository` + custom flight/seat queries). |
| `src/models/` | Sequelize models and table associations. |
| `src/migrations/` & `src/seeders/` | Database schema migrations and sample seed data. |
| `src/utils/` | Shared response templates, `SEAT_TYPES` enum, `AppError`, and date helper. |

---

## Database Schema & ER Diagram

![FLIGHTS Database ER Diagram](./docs/er-diagram.svg)

> **Note:** The `Seat` model, migration, and seeder are present in the repository, while seat API endpoints/controllers/services have not yet been exposed.

---

## API Endpoints (`/api/v1`)

### Health / Info
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/v1/info` | API health/welcome response |
| `GET` | `/api/v2/info` | v2 stub endpoint |

### Airplanes (`/api/v1/airplanes`)
| Method | Endpoint | Description | Request Body / Params |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/v1/airplanes` | Create airplane | `{ "model_no": "AirbusA320", "capacity": 180 }` (`model_no` required, alphanumeric; `capacity` max 1000) |
| `GET` | `/api/v1/airplanes` | Get all airplanes | — |
| `GET` | `/api/v1/airplanes/:id` | Get airplane by ID | `id` in path |
| `PATCH` | `/api/v1/airplanes/:id` | Update airplane | Partial fields in body |
| `DELETE` | `/api/v1/airplanes/:id` | Delete airplane | `id` in path |

### Cities (`/api/v1/cities`)
| Method | Endpoint | Description | Request Body / Params |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/v1/cities` | Create city | `{ "name": "Delhi", "state": "Delhi", "country": "India" }` (`name`, `state` required) |
| `GET` | `/api/v1/cities` | Get all cities | — |
| `GET` | `/api/v1/cities/:id` | Get city by ID | `id` in path |
| `PATCH` | `/api/v1/cities/:id` | Update city | Partial fields in body |
| `DELETE` | `/api/v1/cities/:id` | Delete city | `id` in path |

### Airports (`/api/v1/airports`)
| Method | Endpoint | Description | Request Body / Params |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/v1/airports` | Create airport | `{ "name": "IGI Airport", "code": "DEL", "address": "New Delhi", "cityId": 1, "country": "India" }` (`name`, `code`, `cityId` required) |
| `GET` | `/api/v1/airports` | Get all airports | — |
| `GET` | `/api/v1/airports/:id` | Get airport by ID | `id` in path |
| `PATCH` | `/api/v1/airports/:id` | Update airport | Partial fields in body |
| `DELETE` | `/api/v1/airports/:id` | Delete airport | `id` in path |

### Flights (`/api/v1/flights`)
| Method | Endpoint | Description | Request Body / Query Params |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/v1/flights` | Create flight | `{ "flightNumber": "AI-202", "airplaneId": 1, "departureAirportId": "DEL", "arrivalAirportId": "BOM", "departureTime": "2026-12-05T10:00:00Z", "arrivalTime": "2026-12-05T12:00:00Z", "price": 5000, "boardingGate": "A1", "totalSeats": 180 }` |
| `GET` | `/api/v1/flights` | Search/filter flights | Query params: `trips=DEL-BOM`, `price=1000-5000`, `travellers=2`, `tripDate=2026-12-05`, `sort=price_ASC,departureTime_ASC` |
| `GET` | `/api/v1/flights/:id` | Get flight by ID | `id` in path |
| `PATCH` | `/api/v1/flights/:id/seats` | Update remaining seats | `{ "seats": 2, "decrease": true }` (`seats` required; `decrease` defaults to `true`) |

---

## Setup & Running Locally

### Prerequisites
- **Node.js** (v18+ recommended) and **npm**
- **MySQL** server running locally

### 1. Clone and Install Dependencies
```bash
git clone https://github.com/Kanishkverma777/AIRLINE-BOOKING.git
cd AIRLINE-BOOKING
npm install
```

### 2. Configure Environment Variables
Create a `.env` file in the project root:
```env
PORT=3000
```

### 3. Configure Database (`src/config/config.json`)
`src/config/config.json` is listed in `.gitignore`, so you must create it manually before running Sequelize commands or starting the server.

Create `src/config/config.json`:
```json
{
  "development": {
    "username": "root",
    "password": "YOUR_MYSQL_PASSWORD",
    "database": "FLIGHTS",
    "host": "127.0.0.1",
    "dialect": "mysql"
  },
  "test": {
    "username": "root",
    "password": null,
    "database": "database_test",
    "host": "127.0.0.1",
    "dialect": "mysql"
  },
  "production": {
    "username": "root",
    "password": null,
    "database": "database_production",
    "host": "127.0.0.1",
    "dialect": "mysql"
  }
}
```

---

## Sequelize Setup & Commands

Because there is no `.sequelizerc` at the repository root, `sequelize-cli` expects `config/config.json`, `migrations/`, `models/`, and `seeders/` inside your current working directory. **Run all `npx sequelize-cli` commands from inside `src/`:**

```bash
cd src
```

### 1. Create the Database & Run Migrations
```bash
# Create the database defined in src/config/config.json
npx sequelize-cli db:create

# Run all migrations (Airplanes, Cities, Airports, City-Airport FK, Flights, Seats)
npx sequelize-cli db:migrate

# Verify migration status
npx sequelize-cli db:migrate:status
```

### 2. Run Seeders (Important Order!)
> **Important:** Do **not** run `npx sequelize-cli db:seed:all` on an empty database. Because `20261129153135-add.flight.js` has an earlier timestamp than `20261129153147-add.airport.js` and `20261129153209-add.city.js`, running `db:seed:all` chronologically will fail on foreign key constraints (`Flights` → `Airports` → `Cities`).

Run the seeders in dependency order from inside `src/`:
```bash
npx sequelize-cli db:seed --seed 20261116100911-add.airplane.js
npx sequelize-cli db:seed --seed 20261129153209-add.city.js
npx sequelize-cli db:seed --seed 20261129153147-add.airport.js
npx sequelize-cli db:seed --seed 20261129153135-add.flight.js
npx sequelize-cli db:seed --seed 20261201190633-add.seat.js
```

### 3. Common Sequelize CLI Commands (for Extending the Project)
Run from `src/`:
```bash
# Undo the most recent migration
npx sequelize-cli db:migrate:undo

# Undo all migrations
npx sequelize-cli db:migrate:undo:all

# Undo all seed data
npx sequelize-cli db:seed:undo:all

# Generate a new model + migration
npx sequelize-cli model:generate --name Booking --attributes userId:integer,status:string

# Generate a standalone migration
npx sequelize-cli migration:generate --name add-column-to-flights

# Generate a new seeder
npx sequelize-cli seed:generate --name add-sample-data
```

*(Optional tip: If you want to run `npx sequelize-cli` from the project root instead of `cd src`, create a `.sequelizerc` file at the project root mapping `config`, `models-path`, `migrations-path`, and `seeders-path` to `./src/...`.)*

---

## Start the Server

Return to the project root and start the development server with `nodemon`:
```bash
cd ..
npm run dev
```

Verify the server is running:
```bash
curl http://localhost:3000/api/v1/info
```
Expected response:
```json
{
  "success": true,
  "message": "Welcome to the Airline Booking API",
  "error": {},
  "data": {}
}
```
