# User Management Microservice

Description


## Stack
Runtime: Node.js
Language: TypeScript
Framework: Express.js
Database: MongoDB (Atlas)
ORM: Prisma
Auth: JWT (access + refresh), bcrypt for hashing
Validation: Joi (pending)
Docs: Swagger/OpenAPI (pending)

## Prerequisites
Node.js version, npm, a MongoDB Atlas account.

## Environment Variables

|---|---|
| `PORT` | Port the server listens on. Defaults to 3000. |
| `DATABASE_URL` | MongoDB connection string. Must include a database name before the query string. |
| `JWT_SECRET` | Secret used to sign access tokens. |
| `JWT_REFRESH_SECRET` | Secret used to sign refresh tokens. Must differ from `JWT_SECRET`. |

## Installation
1. Clone
2. npm install
3. cp .env.example .env and fill in values
4. npx prisma db push
5. npx prisma generate
6. npm run dev

## API Documentation


## Endpoints
Registration 
login


## note 
Generate the JWT secrets with openssl rand -hex 32. .env is gitignored and must never be committed.
MongoDB doesn't support Prisma Migrate, so schema changes are applied with prisma db push