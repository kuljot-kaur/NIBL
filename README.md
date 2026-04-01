# NIBL Project

## Overview
NIBL is a full-stack application designed to manage smart fridges, community markets, and AI-powered shopping experiences. The project is organized into backend and frontend components, with a focus on food management, community sharing, and smart shopping features.

## Project Structure

```
backend/
    main.py                # FastAPI backend entry point
    db/                    # Database and Supabase integration
    models/                # Pydantic schemas and data models
    routers/               # API route handlers (auth, community, fridge, recipes, smart)
    services/              # Business logic (AI engine, expiry monitor)
frontend/
    src/                   # React app source code
        components/        # Reusable UI components
        pages/             # Application pages (AiFridge, AuthPage, etc.)
        services/          # API client logic
    public/                # Static assets
    index.html             # Main HTML file
neon_entropy/
    DESIGN.md              # Design documentation
```

## Backend
- **Framework:** FastAPI (Python)
- **Features:**
  - User authentication
  - Community market management
  - Smart fridge inventory
  - Recipe suggestions
  - AI-powered shopping and expiry monitoring

## Frontend
- **Framework:** React (Vite, Tailwind CSS)
- **Features:**
  - User dashboard
  - Community market UI
  - Smart shopping assistant
  - Responsive design

## Getting Started

### Backend
1. Navigate to the backend directory:
   ```sh
   cd backend
   ```
2. Install dependencies:
   ```sh
   pip install -r requirements.txt
   ```
3. Run the FastAPI server:
   ```sh
   uvicorn main:app --reload
   ```

### Frontend
1. Navigate to the frontend directory:
   ```sh
   cd frontend
   ```
2. Install dependencies:
   ```sh
   npm install
   ```
3. Start the development server:
   ```sh
   npm run dev
   ```

## Contributing
Pull requests are welcome. For major changes, please open an issue first to discuss what you would like to change.

## License
[MIT](LICENSE)
