# MediTrack Frontend

This is the MediTrack frontend built with Next.js and Tailwind CSS. It provides:

- a public patient booking experience
- a doctor directory with specialty search and availability
- patient-facing pages for portal, hospital overview, and product information

## Getting Started

From the `frontend` folder:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Configuration

To connect the frontend to the backend, set:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

The app loads doctors and appointments from the backend API.

## Pages

- `/` — homepage with appointment booking and doctor highlights
- `/doctors` — searchable doctors directory
- `/patients` — patient portal overview
- `/hospital` — hospital operations overview
- `/about` — application purpose and usage guidance

## Notes

The frontend works with the backend API. Make sure the backend is running on the configured API URL before booking appointments.
