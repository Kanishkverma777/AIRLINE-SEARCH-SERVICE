# Airline Flights & Search Service

RESTful microservice for managing airline inventory—**Airplanes**, **Cities**, **Airports**, **Flights**, and **Seats**—with flight search, filtering, sorting, and transactional seat updates. Part of a multi-service architecture alongside the **Auth**, **Booking**, and **Notification** services.

---

## Architecture

![Airline Flights & Search Service Architecture](./docs/microservice-architecture.svg)

Follows a layered **MVC + Service–Repository** pattern inside `src/`:

`Routes → Middleware → Controllers → Services → Repositories → Models → MySQL`

- **Auth Service**: User accounts, roles, and JWT authentication (external).
- **Booking Service**: Reservations and tickets; calls `GET /api/v1/flights/:id` and `PATCH /api/v1/flights/:id/seats` on this service.
- **Notification Service**: Email, SMS, and alerts (external).

---

## Tech Stack

- **Node.js** (CommonJS) & **Express 5** — HTTP server, routing, middleware
- **Sequelize 6 ORM** & **sequelize-cli** — models, associations, eager loading, migrations, seeders, transactions
- **MySQL** (`mysql2`) — relational database (`FLIGHTS`)
- **Winston** — logging (console + `combined.log`)
- **http-status-codes** — HTTP status constants
- **dotenv** — environment configuration
- **nodemon** — local development server

---

## Database Schema (Sequelize Models)

| Table | Notes |
| :--- | :--- |
| `Cities` | Unique `name`; `hasMany` Airports (`CASCADE`). |
| `Airports` | Unique `name`, `code`, `address`; `belongsTo` City; `hasMany` Flights. |
| `Airplanes` | `model_no` (alphanumeric), `capacity` (max `1000`); `hasMany` Flights & Seats. |
| `Flights` | Unique `flightNumber`; references `Airplanes.id` and `Airports.code`; stores schedule, `price`, `boardingGate`, `totalSeats`. |
| `Seats` | References `Airplanes.id`; `row`, `col`, `type` (`economy`, `business`, `first`). Schema & seeder exist (API not yet exposed). |

Seat inventory updates (`PATCH /api/v1/flights/:id/seats`) run inside a Sequelize **transaction** with a parameterized `SELECT ... FOR UPDATE` row lock, check for missing flights (`404`) and overbooking (`409`), and reload the updated row before committing.

---

## API Endpoints (`/api/v1`)

| Resource | Endpoints | Notes |
| :--- | :--- | :--- |
| **Info** | `GET /info`, `GET /api/v2/info` | Service info (`v2` is a stub) |
| **Airplanes** | `POST /airplanes`, `GET /airplanes`, `GET /airplanes/:id`, `PATCH /airplanes/:id`, `DELETE /airplanes/:id` | Create requires `model_no` |
| **Cities** | `POST /cities`, `GET /cities`, `GET /cities/:id`, `PATCH /cities/:id`, `DELETE /cities/:id` | Create requires `name`, `state` |
| **Airports** | `POST /airports`, `GET /airports`, `GET /airports/:id`, `PATCH /airports/:id`, `DELETE /airports/:id` | Create requires `name`, `code`, `cityId` |
| **Flights** | `POST /flights`, `GET /flights`, `GET /flights/:id`, `PATCH /flights/:id/seats` | `GET /flights` supports `trips`, `price`, `travellers`, `tripDate`, `sort`; `PATCH /:id/seats` takes positive integer `seats` and optional `decrease` flag (defaults to `true`) |

---

## Setup & Running

### 1. Install & Configure
```bash
npm install
```

Create `.env` in the root:
```env
PORT=3000
```

Create `src/config/config.json` (gitignored) with your MySQL credentials for `development` (`database: "FLIGHTS"`, `dialect: "mysql"`).

### 2. Migrate & Seed (run from `src/`)
```bash
cd src
npx sequelize-cli db:create
npx sequelize-cli db:migrate

# Run seeders in dependency order (do not use db:seed:all on an empty DB)
npx sequelize-cli db:seed --seed 20261116100911-add.airplane.js
npx sequelize-cli db:seed --seed 20261129153209-add.city.js
npx sequelize-cli db:seed --seed 20261129153147-add.airport.js
npx sequelize-cli db:seed --seed 20261129153135-add.flight.js
npx sequelize-cli db:seed --seed 20261201190633-add.seat.js
```

### 3. Start Server
```bash
cd ..
npm run dev
```

Verify:
```bash
curl http://localhost:3000/api/v1/info
```

---

## Notes
- `Seat` endpoints and flight `PATCH /:id` / `DELETE /:id` are not yet implemented.
- No automated tests yet (`npm test` is a placeholder).
