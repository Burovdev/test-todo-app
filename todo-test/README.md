# Todo Test Backend

A minimal Prisma + Express service that powers the Todo mobile client. Follow the steps below to bootstrap a local environment with Docker, migrations, and the development server.

## Prerequisites

- Node.js 24.x (managed via `nvm`)
- pnpm (v9+ recommended)
- Docker with Compose

## Setup & Run

1. **Clone the repository**

   ```sh
   git clone git@github.com:Burovdev/todo-test.git
   cd todo-test
   ```

2. **Configure environment variables**

   ```sh
   cp .env.example .env
   ```

3. **Match the Node version from `.nvmrc`**

   ```sh
   nvm install 24
   nvm use 24
   ```

4. **Install dependencies**

   ```sh
   pnpm install
   ```

5. **Start the infrastructure stack**

   ```sh
   docker-compose up -d
   ```

6. **Run Prisma migrations**

   ```sh
   pnpm prisma:mig
   ```

7. **Start the API in watch mode**
   ```sh
   pnpm start:dev
   ```

Once the server is running, the REST endpoints are available at `http://localhost:3000/api/tasks`. Restart the migrations or Docker stack whenever you update the Prisma schema or database dependencies.
