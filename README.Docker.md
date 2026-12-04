# Docker Setup

For complete Docker setup instructions, see [DOCKER_SETUP.md](./DOCKER_SETUP.md).

## Quick Start

1. Copy `env.example` to `.env` and fill in your values
2. Run `docker compose up --build`
3. Access the app at http://localhost:5001

## What's Included

- **MongoDB** service with persistent data storage
- **Travel App Server** with React frontend built-in
- Automatic health checks and dependency management
- Volume persistence for uploads and database

See [DOCKER_SETUP.md](./DOCKER_SETUP.md) for detailed documentation, troubleshooting, and production deployment guides.

### References
* [Docker's Node.js guide](https://docs.docker.com/language/nodejs/)
* [Docker Compose documentation](https://docs.docker.com/compose/)