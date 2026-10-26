# Lab Task 2 – Drone Delivery API (NestJS)

| SL | Name | ID | Section |
|----|------|----|---------|
| 34 | MD. SADAT HOSSAIN | 23-54928-3 | D |

NestJS + TypeORM + PostgreSQL (built on the provided `nest-boilerplate`).

## Entities
| Entity | Table | Fields |
|--------|-------|--------|
| Drone | drones | id, name, model, maxPayloadKg, batteryCapacity |
| Customer | customers | id, name, email, phone, address |
| DeliveryOrder | delivery_orders | id, packageName, destination, weightKg, status |

## Database setup
1. Install PostgreSQL and start it.
2. Create the database: `psql -U postgres -c "CREATE DATABASE drone_delivery;"` (or use pgAdmin).
3. `cp .env.example .env` (Windows: `copy .env.example .env`) and set `DB_PASSWORD` if needed.

## Install & run
```bash
pnpm install
pnpm run migration:run    # runs the migration, creates the 3 tables
pnpm run start:dev        # http://localhost:5001
```

## Endpoints
| Method | Endpoint | Behavior |
|--------|----------|----------|
| POST | /drones | Create a drone |
| GET | /drones | List all drones |
| POST | /customers | Create a customer |
| GET | /customers | List all customers |
| POST | /delivery-orders | Create a delivery order |
| GET | /delivery-orders | List all delivery orders |

Invalid or empty required fields return `400 Bad Request`.
Postman screenshots are in `screenshots/`.
