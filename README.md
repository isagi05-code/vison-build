# Vison Application

A modern web application with React frontend and Node.js backend.

## Project Structure

```
vison-build/
├── frontend/          # Frontend React application
│   ├── public/        # Static files
│   ├── src/           # Source code
│   ├── package.json   # Frontend dependencies
│   └── ...
├── backend/           # Backend Node.js/Express server
│   ├── src/
│   │   └── index.js   # Main server file
│   ├── package.json   # Backend dependencies
│   └── .env           # Environment variables
└── README.md          # This file
```

## Getting Started

### Prerequisites

- Node.js (v16 or later)
- npm (v7 or later) or yarn

### Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd vison-build
   ```

2. **Set up the backend**
   ```bash
   cd backend
   npm install
   cp .env.example .env  # Update the .env file with your configuration
   ```

3. **Set up the frontend**
   ```bash
   cd ../frontend
   npm install
   ```

### Running the Application

1. **Start the backend server**
   ```bash
   cd backend
   npm run dev
   ```
   The backend server will start on `http://localhost:5000`

2. **Start the frontend development server**
   ```bash
   cd frontend
   npm run dev
   ```
   The frontend will be available at `http://localhost:3000`

## Deployment

### Frontend
Build the frontend for production:
```bash
cd frontend
npm run build
```

The built files will be in the `dist` directory, ready to be served by any static file server.

### Backend
For production, you'll need to:
1. Set `NODE_ENV=production` in your `.env` file
2. Use a process manager like PM2 to keep the Node.js server running
3. Set up a reverse proxy (like Nginx) in front of your Node.js server

## Environment Variables

### Backend (`.env`)
```
PORT=5000
NODE_ENV=development
# Add other environment variables here
```

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.
