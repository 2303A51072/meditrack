# MediTrack

MediTrack is a hospital appointment booking project with a Next.js frontend and an Express + Sequelize backend. It is built as a demo and starter app for healthcare scheduling, doctor management, and patient workflows.

## What is included

- `backend` - Express API server with SQLite, Sequelize, auth, appointments, doctors, patients, billing, and records.
- `frontend` - Next.js app with public booking, doctor discovery, and responsive patient-facing pages.
- `docker-compose.yml` - basic setup for running backend and frontend together.

## Key features

- Patient appointment booking without login
- Doctor directory with specialties, availability, and contact details
- SMS appointment confirmation support via Twilio
- Backend API for doctors, appointments, patients, billing, departments, and records
- Role-based auth support for doctors, patients, and admins

## Local setup

### Backend

```bash
cd backend
npm install
cp .env.example .env
# then update .env values if you need SMS support
npm start
```

The backend listens on `http://localhost:5000` by default.

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

### With Docker Compose

```bash
docker-compose up --build
```

Once the services are running, open the website in your browser:

- Frontend: `http://localhost:3000`
- Backend API: `http://localhost:5000`

These URLs are permanent for local development while Docker is running.

You can also access the admin login page at:

- `http://localhost:3000/login`

## Environment variables

Create `backend/.env` from `backend/.env.example` and add values for:

- `PORT` (optional)
- `ADMIN_EMAIL`
- `ADMIN_PASSWORD`
- `TWILIO_ACCOUNT_SID`
- `TWILIO_AUTH_TOKEN`
- `TWILIO_PHONE_NUMBER`
- `GUEST_PASSWORD` (optional)

If Twilio values are not provided, bookings still work, but SMS notifications will not be sent.

## Frontend configuration

The frontend can use:

- `NEXT_PUBLIC_API_URL` to point to the backend API

Example:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

## Example workflows

- Visit `/` to book a new appointment.
- Visit `/doctors` to browse specialists and see available slots.
- Visit `/patients` for patient portal guidance and links.

## Next improvements

You can extend MediTrack by adding:

- authenticated patient and doctor dashboards
- appointment cancellation and rescheduling
- admin CRUD pages for doctors, patients, and departments
- calendar-based booking and availability management
- richer medical records and billing views
