# Dino Camp Roster

A full-stack web application for managing campers at Dino Camp. Users can view and edit their usernames and save changes to the database.

## Features

- **User Management**: View and edit camper usernames
- **Real-time Updates**: Changes are saved to a PostgreSQL database
- **Modern UI**: Built with React, TypeScript, and Tailwind CSS
- **RESTful API**: Express backend with proper endpoints

## Tech Stack

### Frontend
- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Styling
- **shadcn/ui** - UI component library (Radix UI)
- **React Router** - Client-side routing
- **TanStack React Query** - Server state management
- **React Hook Form + Zod** - Form handling and validation

### Backend
- **Node.js** - Runtime environment
- **Express** - Web framework
- **PostgreSQL** - Database

### Development Tools
- **Vitest** - Testing framework
- **ESLint** - Code linting

## Project Structure

```
dino-camp-roster-frontend-only/
├── frontend/          # React frontend application
│   ├── src/
│   │   ├── components/  # React components
│   │   ├── pages/        # Page components
│   │   ├── hooks/        # Custom React hooks
│   │   └── lib/          # Utility functions
│   ├── public/        # Static assets
│   └── package.json   # Frontend dependencies
├── backend/           # Express backend server
│   ├── server.js     # Main server file
│   ├── .env          # Environment variables (not in git)
│   └── package.json  # Backend dependencies
├── db/               # Database scripts
│   ├── schema.sql    # Database schema
│   └── seed.sql      # Seed data
└── package.json      # Root package.json for running both servers
```

## Getting Started

### Prerequisites

- **Node.js** (v18 or higher)
- **npm** or **bun**
- **PostgreSQL** (running locally on port 5432)

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd dino-camp-roster-frontend-only
   ```

2. **Install frontend dependencies**
   ```bash
   cd frontend
   npm install
   cd ..
   ```

3. **Install backend dependencies**
   ```bash
   cd backend
   npm install
   cd ..
   ```

4. **Set up the database**
   
   Create a PostgreSQL database:
   ```bash
   createdb dinoCamp
   ```
   
   Run the schema and seed scripts:
   ```bash
   psql dinoCamp -f db/schema.sql
   psql dinoCamp -f db/seed.sql
   ```

5. **Configure environment variables**
   
   Create a `backend/.env` file with your database credentials:
   ```bash
   # Make sure to change these values to match your local environment
   SESSION_SECRET=my-super-secret-key-12345
   
   # Backend port
   PORT=4000
   
   # Local Postgres config
   RDS_PORT=5432
   RDS_HOSTNAME=localhost
   RDS_USERNAME=postgres
   RDS_PASSWORD=admin123
   RDS_DB_NAME=dinoCamp
   
   # Full Postgres connection string
   DATABASE_URL=postgres://postgres:admin123@localhost:5432/dinoCamp
   ```

## Running the Application

### Option 1: Run Both Servers Together (Recommended)

From the root directory:
```bash
npm run dev
```

This will start both the backend (port 4000) and frontend (port 8080) servers simultaneously.

### Option 2: Run Servers Separately

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

### Access the Application

- **Frontend**: http://localhost:8080
- **Backend API**: http://localhost:4000
- **Health Check**: http://localhost:4000/api/health

## Database

### Schema

The `users` table includes:
- `id` - Primary key (auto-increment)
- `first_name` - User's first name
- `last_name` - User's last name
- `email` - Unique email address
- `created_at` - Timestamp of account creation

### Seed Data

The seed script adds 4 sample campers:
- Ava Raptor
- Leo Triceratops
- Mia Stego
- Noah Rex

## Available Scripts

### Root Level
- `npm run dev` - Start both frontend and backend servers
- `npm run dev:frontend` - Start only the frontend server
- `npm run dev:backend` - Start only the backend server

### Frontend (`frontend/`)
- `npm run dev` - Start Vite dev server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm test` - Run tests

### Backend (`backend/`)
- `npm run dev` - Start Express server
- `npm start` - Start server in production mode

## Development

### Adding New Features

1. **Frontend Changes**: Edit files in `frontend/src/`
2. **Backend Changes**: Edit `backend/server.js` or add new route files
3. **Database Changes**: Update `db/schema.sql` and run migrations

### Testing

Run frontend tests:
```bash
cd frontend
npm test
```

## License

This project is for educational purposes.

## Contributors

Created for Dino Camp roster management.
