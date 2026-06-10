🏗️ Phase 1: Infrastructure & Project Setup
The goal here is to get your local environment running with NestJS, PostgreSQL, and Redis talking to each other.

[Done] Task 1.1: Spin up a docker-compose.yml file containing local PostgreSQL and Redis instances.

[Done] Task 1.2: Initialize a new NestJS TypeScript project using the Nest CLI.

[Done] Task 1.3: Install and configure @nestjs/typeorm (or Prisma) for PostgreSQL, and a Redis module (like @liaoliaots/nestjs-redis).

[Done] Task 1.4: Verify database connections on app startup using a basic health-check endpoint.

🔒 Phase 2: User Authentication & Database Schema
Before anyone can create a poll, we need to know who they are. This phase stays strictly within PostgreSQL.

[Done] Task 2.1: Create the PostgreSQL User and Poll entities/schemas (keeping final_results as a JSONB column on the Poll table).

[Done] Task 2.2: Implement user registration with password hashing (using bcrypt).

[Done] Task 2.3: Setup JWT authentication guards to protect endpoints.

📝 Phase 3: Poll Management (The Core REST API)
Here, we build the traditional HTTP endpoints for handling poll lifecycles.

[Done] Task 3.1: Create POST /polls – Allows an authenticated user to create a poll metadata record in Postgres (Question, Options, and Status set to active).

[Done] Task 3.2: Create GET /polls/:id – Fetches a poll. If it's active, it will pull the current stats (which we'll hook to Redis later). If it's closed, it pulls the static JSONB results from Postgres.

⚡ Phase 4: The Real-Time Voting Engine (WebSockets + Redis)
This is the heart of the app where HTTP writes update an in-memory Redis state and stream changes down to users.

[] Task 4.1: Install NestJS WebSocket packages and configure the PollsGateway with Socket.io.

[] Task 4.2: Implement WebSocket "Rooms" so clients only receive events for the specific pollId they are currently viewing.

[] Task 4.3: Create the POST /polls/:id/vote REST endpoint.

It should check Redis to ensure the user hasn't voted yet.

It should run an atomic HINCRBY in Redis to log the vote.

[] Task 4.4: Inside that same voting endpoint, trigger the WebSocket gateway to broadcast the updated Redis hash data to everyone in that poll's room.

🏁 Phase 5: Poll Closure & Archive Sync
Cleaning up memory and ensuring data durability when the voting concludes.

[] Task 5.1: Create POST /polls/:id/close (restricted to the poll creator).

[] Task 5.2: Read the final vote counts from Redis, write that final object into the Postgres final_results column, and flip the status to closed.

[] Task 5.3: Delete the active keys from Redis to free up memory and emit a final pollClosed event over WebSockets.
