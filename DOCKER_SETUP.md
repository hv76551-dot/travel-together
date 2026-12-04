# Docker Setup Guide

This guide will help you set up and run the Travel App using Docker and Docker Compose.

## Prerequisites

- Docker Desktop installed and running
- Docker Compose (included with Docker Desktop)
- At least 4GB of RAM available for Docker

## Quick Start

1. **Create your `.env` file:**
   ```bash
   cp env.example .env
   ```
   Then edit `.env` and fill in your actual values for:
   - `JWT_SECRET` (use a strong random string)
   - `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET`
   - `OPENAI_API_KEY` (if using AI features)
   - `CLOUDINARY_*` credentials (if using image uploads)
   - `EMAIL_*` credentials (if using email notifications)
   - Other API keys as needed

   **Important:** The `MONGODB_URI` will be automatically set to `mongodb://mongodb:27017/travel-app` by docker-compose, so you don't need to change it.

2. **Build and start the containers:**
   ```bash
   docker compose up --build
   ```

   This will:
   - Build the React frontend
   - Build the Node.js backend
   - Start MongoDB container
   - Start the server container
   - Set up networking between containers

3. **Access the application:**
   - Frontend & API: http://localhost:5001
   - MongoDB: localhost:27017 (if you need direct access)

## Docker Compose Services

### MongoDB Service
- **Image:** mongo:7.0
- **Port:** 27017
- **Data Persistence:** Data is stored in a Docker volume (`mongodb-data`)
- **Health Check:** Automatically checks MongoDB readiness before starting the server

### Server Service
- **Port:** 5001
- **Build:** Built from the Dockerfile in the project root
- **Dependencies:** Waits for MongoDB to be healthy before starting
- **Volumes:** 
  - `./server/uploads` - Persists uploaded files (avatars, tickets) between container restarts

## Environment Variables

The application uses environment variables from your `.env` file. Key variables:

- `MONGODB_URI` - Automatically set to use the MongoDB service
- `JWT_SECRET` - Secret key for JWT tokens (change in production!)
- `PORT` - Server port (default: 5001)
- `NODE_ENV` - Set to `production` in Docker

See `env.example` for all available environment variables.

## Common Commands

### Start services in detached mode:
```bash
docker compose up -d
```

### View logs:
```bash
# All services
docker compose logs -f

# Specific service
docker compose logs -f server
docker compose logs -f mongodb
```

### Stop services:
```bash
docker compose down
```

### Stop and remove volumes (⚠️ deletes database data):
```bash
docker compose down -v
```

### Rebuild after code changes:
```bash
docker compose up --build
```

### Execute commands in running container:
```bash
# Access server container shell
docker compose exec server sh

# Access MongoDB shell
docker compose exec mongodb mongosh travel-app
```

## Data Persistence

- **MongoDB Data:** Stored in Docker volume `mongodb-data` - persists between container restarts
- **Uploads:** Stored in `./server/uploads` directory on your host machine
- **Build Artifacts:** Rebuilt each time you run `docker compose up --build`

## Troubleshooting

### Port already in use
If port 5001 or 27017 is already in use:
1. Stop the service using that port
2. Or modify the port mapping in `compose.yaml`:
   ```yaml
   ports:
     - "5002:5001"  # Use port 5002 on host instead
   ```

### MongoDB connection issues
- Check MongoDB container is running: `docker compose ps`
- Check MongoDB logs: `docker compose logs mongodb`
- Verify health check: `docker compose exec mongodb mongosh --eval "db.adminCommand('ping')"`

### Build failures
- Clear Docker build cache: `docker builder prune`
- Remove old images: `docker compose down --rmi all`
- Rebuild from scratch: `docker compose build --no-cache`

### Environment variables not loading
- Ensure `.env` file exists in the project root
- Check file has no syntax errors
- Verify variables are not commented out
- Restart containers: `docker compose restart`

### Uploads directory permissions
If you encounter permission issues with uploads:
```bash
# Fix permissions (Linux/Mac)
sudo chown -R $USER:$USER ./server/uploads

# Or run container with different user (modify Dockerfile USER directive)
```

## Production Deployment

For production deployment:

1. **Use strong secrets:**
   - Generate a strong `JWT_SECRET`: `openssl rand -base64 32`
   - Use strong database passwords
   - Secure all API keys

2. **Use MongoDB Atlas or managed database:**
   - Update `MONGODB_URI` in `.env` to your Atlas connection string
   - Remove MongoDB service from `compose.yaml` or use external service

3. **Set up reverse proxy:**
   - Use Nginx or Traefik in front of the application
   - Configure SSL/TLS certificates

4. **Resource limits:**
   Add to `compose.yaml`:
   ```yaml
   server:
     deploy:
       resources:
         limits:
           cpus: '1'
           memory: 1G
   ```

5. **Use Docker secrets for sensitive data:**
   Instead of `.env` file, use Docker secrets in production

## Development vs Production

- **Development:** Use `docker compose up` with hot-reload (if configured)
- **Production:** Use `docker compose up -d` for detached mode
- **Production:** Consider using `docker compose -f compose.prod.yaml` with production-specific settings

## Additional Resources

- [Docker Documentation](https://docs.docker.com/)
- [Docker Compose Documentation](https://docs.docker.com/compose/)
- [MongoDB Docker Image](https://hub.docker.com/_/mongo)

