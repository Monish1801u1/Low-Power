# Smart Home Power Usage Monitoring and Low-Power IoT Simulation System

A full-stack web application with React, TypeScript, Vite, Tailwind CSS, Motion, and Chart.js on the frontend, and Node.js, Express, TypeScript, and MongoDB on the backend.

## Prerequisites
- Node.js (v18+)
- MongoDB running locally on `mongodb://127.0.0.1:27017` (or change `MONGO_URI` in `backend/.env`)

## Project Structure
- `backend/`: Server, auth, MongoDB models, device simulation, and analytics endpoints.
- `frontend/`: React components, views, global auth context, Vite and Tailwind configuration.

## Installation and Execution

### Running the Backend
```bash
cd backend
npm install
# To run in development mode with auto-reload:
npm run dev
# To build and run the compiled JS:
npm run build
npm start
```

### Running the Frontend
Open a new terminal window:
```bash
cd frontend
npm install
npm run dev
```

The frontend will be available at `http://localhost:5173`.
The backend runs at `http://localhost:5000` and the frontend proxies `/api` calls.

## Testing the Simulation
1. Create a new account or log in.
2. In the "Devices" panel, click "Seed Virtual Devices".
3. Toggle the power of some devices `ON`. 
4. The background simulation interval runs every 10 seconds. Observe the real-time polling updates.
5. Inactive devices (when not manually toggled/interacted) will automatically drop to `idle` mode, and eventually `sleep` mode, lowering overall power consumption.
