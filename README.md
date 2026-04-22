# TurfZone - Premium Turf Booking Platform

A high-end, extremely premium full-stack application for booking sports turfs in Madurai. It features stunning dark mode aesthetics, glassmorphism UI, smooth Framer Motion animations, and a rich user experience.

## Tech Stack
*   **Frontend**: React 18, Vite, Tailwind CSS, Framer Motion, Lucide React
*   **Backend**: Node.js, Express, MongoDB (Mongoose)

## Directory Structure
```
/Users/hariashwin/turf booking
├── frontend/
│   ├── public/
│   │   └── images/          <-- Generated premium turf images
│   ├── src/
│   │   ├── components/      <-- Hero, Navbar, Filter, TurfCard
│   │   ├── pages/           <-- Home, TurfDetails
│   │   ├── data/            <-- dummyData.js (Madurai turf data)
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── package.json
│   ├── tailwind.config.js
│   └── vite.config.js
└── backend/
    ├── server.js            <-- Express API Server & MongoDB connection
    └── package.json
```

## How to Run the App Locally

### 1. Start the Frontend
The frontend requires Node.js to be installed. Open your terminal and run:

```bash
cd "/Users/hariashwin/turf booking/frontend"
# Install dependencies
npm install

# Start the Vite development server
npm run dev
```
This will start the premium frontend UI at `http://localhost:5173`. We have included high-quality dummy data and beautiful AI-generated imagery for testing.

### 2. Start the Backend API (Optional)
The frontend currently functions fully with its dummy data to demonstrate the amazing user experience. However, an API backend boilerplate is also provided.

```bash
cd "/Users/hariashwin/turf booking/backend"
# Install dependencies
npm install

# Start Express server
node server.js
```
The server will run on `http://localhost:5000`. You can add your `MONGO_URI` to a `.env` file in the backend folder to activate database storage.

## Features Included
*   **Aesthetic UI**: Smooth gradients, neon glow effects, and modern styling matching premium startup applications.
*   **Animations**: Built-in scroll reveals and hover state micro-interactions powered by Framer Motion.
*   **Dummy Data Integration**: Comprehensive list of fictional Madurai turfs (e.g., Velocity Sports Arena, Titan Cricket Ground) localized and complete with ratings, multiple images, and dynamic slot selections.
*   **Interactive Booking System**: A responsive UI on the Details page allowing users to pick a date and visual slot selectors (Morning, Evening, Night) yielding immediate confirmed visual states.
