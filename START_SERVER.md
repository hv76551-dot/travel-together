# How to Start the Travel App

## Prerequisites
1. **MongoDB** must be running (local or MongoDB Atlas)
2. **Node.js** installed (v14 or higher)
3. **Environment variables** configured

## Important Note

**If your server is running on port 8000 instead of 5001**, it's because you have a system environment variable `PORT=8000` set. The proxy is configured to work with port 8000. If you want to use port 5001 instead, unset the PORT environment variable:

```powershell
# Windows PowerShell
Remove-Item Env:\PORT
```

Then restart your server.

## Step-by-Step Instructions

### 1. Set up Environment Variables

Create a `.env` file in the `server` directory (copy from `env.example`):

```bash
# In server directory
cp env.example .env
```

Edit `server/.env` and configure:
- `MONGODB_URI` - Your MongoDB connection string
- `JWT_SECRET` - A secret key for JWT tokens
- `GOOGLE_CLIENT_ID` - Your Google OAuth Client ID
- `GOOGLE_CLIENT_SECRET` - Your Google OAuth Client Secret
- `PORT=5001` - Server port (default: 5001)

Create a `.env` file in the root directory for frontend:

```bash
# In root directory
REACT_APP_API_URL=http://localhost:5001
REACT_APP_GOOGLE_CLIENT_ID=your-google-client-id
```

### 2. Install Dependencies

```bash
# Install frontend dependencies
npm install

# Install server dependencies
cd server
npm install
cd ..
```

### 3. Start the Backend Server

**Option A: Development mode (with auto-reload)**
```bash
cd server
npm run dev
```

**Option B: Production mode**
```bash
cd server
npm start
```

You should see:
```
Server running on port 5001
MongoDB Connected: ...
```

### 4. Start the Frontend (in a new terminal)

```bash
npm start
```

The frontend will start on `http://localhost:3001` (as configured in package.json)

## Troubleshooting

### Connection Refused Error
- **Make sure the backend server is running** on port 5001
- Check if MongoDB is running: `mongod` or verify MongoDB Atlas connection
- Verify the port isn't already in use: `netstat -ano | findstr :5001` (Windows)

### Google Sign-In Not Working
- Verify `REACT_APP_GOOGLE_CLIENT_ID` matches `GOOGLE_CLIENT_ID` in server `.env`
- In Google Cloud Console, add `http://localhost:3001` to authorized JavaScript origins
- Add `http://localhost:3001` to authorized redirect URIs

### MongoDB Connection Error
- Check if MongoDB is running locally, or
- Verify MongoDB Atlas connection string is correct
- Ensure network access is allowed in MongoDB Atlas (if using cloud)

## Quick Start Script

You can also run both servers simultaneously:

**Windows (PowerShell):**
```powershell
# Terminal 1 - Backend
cd server; npm run dev

# Terminal 2 - Frontend  
npm start
```

**Linux/Mac:**
```bash
# Terminal 1 - Backend
cd server && npm run dev

# Terminal 2 - Frontend
npm start
```

