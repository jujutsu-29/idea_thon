# The Idea Board

This project is a simple, two-part web application: a marketing landing page and a connected mini-app called "The Idea Board." It is built with a modern tech stack and is fully containerized with Docker.

## Architectural Choices

-   **Frontend:** [Next.js](https://nextjs.org/) (React Framework)
-   **Styling:** [Tailwind CSS](https://tailwindcss.com/)
-   **Backend:** [Next.js API Routes](https://nextjs.org/docs/api-routes/introduction)
-   **Database:** [PostgreSQL](https://www.postgresql.org/)
-   **ORM:** [Prisma](https://www.prisma.io/)
-   **Containerization:** [Docker](https://www.docker.com/) and [Docker Compose](https://docs.docker.com/compose/)

This stack was chosen to create a modern, efficient, and scalable application. Next.js provides a seamless development experience with its file-based routing and integrated API routes. Prisma offers a type-safe and intuitive way to interact with the PostgreSQL database. The entire application is containerized, ensuring a consistent and reproducible environment for both development and production.

## Running the Application Locally

There are two ways to run the application locally.

### Using Docker (Recommended)

This is the primary method for running the entire application stack as intended for production.

**Prerequisites:**
-   [Docker](https://www.docker.com/get-started) installed and running.

**Instructions:**

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd <repository-directory>
    ```

2.  **Build and run the containers:**
    ```bash
    docker-compose up --build
    ```
    This command will build the Next.js application image, start the application and database containers, and apply any pending database migrations.

3.  **Access the application:**
    Open your browser and navigate to [http://localhost:3000](http://localhost:3000).

The application will be running, connected to the PostgreSQL database inside the Docker container.

### Using NPM (For Frontend Development)

This method is ideal for frontend development as it provides hot-reloading.

**Prerequisites:**
-   [Node.js](https://nodejs.org/) (v20 or later)
-   A separate PostgreSQL database instance running.

**Instructions:**

1.  **Install dependencies:**
    ```bash
    npm install --legacy-peer-deps
    ```

2.  **Set up your environment variables:**
    Create a `.env` file in the root of the project and add your database connection string:
    ```
    DATABASE_URL="postgresql://USER:PASSWORD@HOST:PORT/DATABASE"
    ```

3.  **Run database migrations:**
    ```bash
    npx prisma migrate dev
    ```

4.  **Start the development server:**
    ```bash
    npm run dev
    ```

5.  **Access the application:**
    Open your browser and navigate to [http://localhost:3000](http://localhost:3000).

## API Endpoints

The following API endpoints are available:

### Ideas

-   **`GET /api/ideas`**
    -   **Description:** Retrieves a list of all ideas, sorted by the most recent.
    -   **Response:** `200 OK`
        ```json
        [
          {
            "id": 1,
            "text": "This is a great idea!",
            "upvotes": 5,
            "createdAt": "2023-10-27T10:00:00.000Z"
          }
        ]
        ```

-   **`POST /api/ideas`**
    -   **Description:** Creates a new idea.
    -   **Request Body:**
        ```json
        {
          "text": "My new amazing idea"
        }
        ```
    -   **Response:** `201 Created`
        ```json
        {
          "id": 2,
          "text": "My new amazing idea",
          "upvotes": 0,
          "createdAt": "2023-10-27T11:00:00.000Z"
        }
        ```

### Upvoting

-   **`POST /api/ideas/{id}/upvote`**
    -   **Description:** Increments the upvote counter for a specific idea.
    -   **URL Parameters:** `id` (integer) - The ID of the idea to upvote.
    -   **Response:** `200 OK`
        ```json
        {
          "id": 1,
          "text": "This is a great idea!",
          "upvotes": 6,
          "createdAt": "2023-10-27T10:00:00.000Z"
        }
        ```

## Deployment

This application can be easily deployed to [Vercel](https://vercel.com/).

1.  Create a new project on Vercel and connect it to your Git repository.
2.  Provision a PostgreSQL database (e.g., using Vercel Postgres, Neon, or Supabase).
3.  Add the `DATABASE_URL` from your cloud database provider as an environment variable in the Vercel project settings.

Vercel will automatically build and deploy the application. The Prisma client will use the `DATABASE_URL` to run migrations and connect to the database.