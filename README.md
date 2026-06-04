# The Wild Oasis

**Live demo:** https://the-wild-oasis-rami.netlify.app

An internal hotel management dashboard built with React and Supabase.

## Features

- **Dashboard** — overview of recent bookings, sales, check-ins, and occupancy rate
- **Bookings** — manage all bookings with filtering and sorting
- **Cabins** — manage cabin listings with images and pricing
- **Check-in / Check-out** — handle guest arrivals and departures
- **Settings** — configure breakfast price, booking length limits, and guest caps
- **Authentication** — secure login for hotel staff

## Tech Stack

- [React 18](https://react.dev/)
- [React Router v6](https://reactrouter.com/)
- [React Query](https://tanstack.com/query/v4)
- [Styled Components](https://styled-components.com/)
- [Supabase](https://supabase.com/) — database, auth, and storage
- [Recharts](https://recharts.org/) — dashboard charts
- [React Hook Form](https://react-hook-form.com/)
- [Vite](https://vitejs.dev/)

## Getting Started

### 1. Clone the repo

```bash
git clone <your-repo-url>
cd the-wild-oasis
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up Supabase

- Create a project on [supabase.com](https://supabase.com)
- Run the SQL scripts in `src/data/` to create the tables
- Upload the cabin images from `src/data/cabins/` to a storage bucket named `cabin-images`
- Update the Supabase URL and anon key in `src/services/supabase.js`

### 4. Start the dev server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Deployment

This project includes a `netlify.toml` config for easy deployment on [Netlify](https://netlify.com).
