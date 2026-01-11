# Network Traffic Blocker

A production-ready web application for managing network devices and traffic blocking rules. Built with React 18 (Vite), NestJS, TypeScript, MongoDB, and Material-UI.

## Features

### Core Functionality

- **Device Management**: View, search, filter, and manage devices across multiple networks
  - Server-side pagination (handles 10 to 10,000+ devices)
  - Advanced filtering by vendor, OS, tags
  - Real-time search with debouncing
  - Sorting by IP, hostname, last seen date
  - Bulk device operations

- **Rule Management - Domain Blocking**: Block devices from accessing specific domains
  - Create rules blocking one or many domains
  - Apply to all devices or specific device sets
  - Enable/disable rules on the fly

- **Rule Management - Service Blocking**: Block devices from accessing specific ports
  - Support for TCP, UDP, or ANY protocol
  - Block single or multiple ports
  - Device-specific or network-wide rules

- **Network Management**: Organize devices and rules by network
  - Multiple network support
  - Network-specific device and rule isolation

### Technical Highlights

- **Scalable Architecture**: Server-side pagination, filtering, and sorting
- **Optimistic Updates**: Smooth UI updates with instant feedback
- **Comprehensive Testing**: Jest + React Testing Library on frontend, Jest + Supertest on backend
- **Type Safety**: Full TypeScript coverage
- **Modern UI**: Material-UI with custom theme and responsive design
- **Clean Code**: Strict folder structure, isolated components, zero TODOs

## Tech Stack

### Frontend
- React 18 (Vite)
- TypeScript
- Material-UI (MUI)
- React Router
- TanStack React Query (for data fetching and state management)
- Axios (for HTTP requests)
- Zod (for validation)
- Vitest + React Testing Library
- date-fns

### Backend
- NestJS
- TypeScript
- MongoDB (Mongoose)
- Zod (for validation with nestjs-zod)
- Swagger/OpenAPI (for API documentation)
- Jest + Supertest + mongodb-memory-server

## Project Structure

```
network-traffic-blocker/
├── client/                 # React frontend
│   ├── src/
│   │   ├── features/       # Feature modules
│   │   │   ├── devices/
│   │   │   ├── rules/
│   │   │   └── networks/
│   │   ├── shared/         # Shared components, hooks, theme
│   │   ├── api/            # API clients
│   │   └── App.tsx         # Main application
│   └── package.json
├── server/                 # NestJS backend
│   ├── src/
│   │   ├── modules/        # Feature modules
│   │   │   ├── devices/
│   │   │   ├── rules/
│   │   │   └── networks/
│   │   ├── common/         # Shared utilities
│   │   └── main.ts         # Application entry
│   └── package.json
└── README.md
```

### Folder Structure Rules

- **Each component/unit has its own folder**
- **Each folder contains**: `<Name>.tsx`, `<Name>.sx.ts`, `<Name>.test.tsx`
- **No inline styles** - all styles in `.sx.ts` files
- **Every file has tests**

## Prerequisites

- Node.js 18+ and npm
- MongoDB 6+ (running locally or connection string)

## Setup Instructions

### 1. Clone and Install Dependencies

```bash
# Install root dependencies
npm install

# Install client dependencies
cd client
npm install

# Install server dependencies
cd ../server
npm install
```

### 2. Configure Environment Variables

Create a `.env` file in the `server` directory:

```env
MONGODB_URI=mongodb://localhost:27017/network-traffic-blocker
PORT=3000
CLIENT_URL=http://localhost:5173
```

### 3. Start MongoDB

Make sure MongoDB is running on your system:

```bash
# macOS (if installed via Homebrew)
brew services start mongodb-community

# Or use Docker
docker run -d -p 27017:27017 --name mongodb mongo:6
```

### 4. Seed the Database

Populate the database with sample data (2-3 networks, 200+ devices, sample rules):

```bash
cd server
npm run seed
```

This will create:
- 3 networks (Corporate Network, Guest Network, IoT Network)
- 200+ devices distributed across networks
- Sample blocking rules for each network

### 5. Start Development Servers

**Terminal 1 - Backend:**
```bash
cd server
npm run start:dev
```

The backend will start on `http://localhost:3000`

**Terminal 2 - Frontend:**
```bash
cd client
npm run dev
```

The frontend will start on `http://localhost:5173`

### 6. Access the Application

Open your browser and navigate to:
```
http://localhost:5173
```

### 7. Access API Documentation

Swagger/OpenAPI documentation is available at:
```
http://localhost:3000/api/docs
```

## Available Scripts

### Root
```bash
npm run install:all       # Install all dependencies
npm run dev:client        # Start client dev server
npm run dev:server        # Start server dev server
npm run test:all          # Run all tests
```

### Client
```bash
npm run dev               # Start dev server
npm run build             # Build for production
npm run test              # Run tests
npm run test:ui           # Run tests with UI
npm run test:coverage     # Run tests with coverage
```

### Server
```bash
npm run start:dev         # Start dev server with watch
npm run build             # Build for production
npm run start:prod        # Start production server
npm run test              # Run tests
npm run test:watch        # Run tests in watch mode
npm run test:cov          # Run tests with coverage
npm run seed              # Seed database with sample data
```

## API Endpoints

### Networks
- `GET /api/networks` - Get all networks
- `POST /api/networks` - Create network
- `PATCH /api/networks/:id` - Update network
- `DELETE /api/networks/:id` - Delete network

### Devices
- `GET /api/networks/:networkId/devices` - Get paginated devices (supports query params: page, limit, search, sortBy, sortOrder, vendor, os, tag)
- `POST /api/networks/:networkId/devices` - Create device
- `POST /api/networks/:networkId/devices/bulk` - Create multiple devices
- `PATCH /api/networks/:networkId/devices/:id` - Update device
- `DELETE /api/networks/:networkId/devices/:id` - Delete device

### Rules
- `GET /api/networks/:networkId/rules` - Get all rules for network
- `POST /api/networks/:networkId/rules` - Create rule
- `PATCH /api/networks/:networkId/rules/:id` - Update rule
- `PATCH /api/networks/:networkId/rules/:id/toggle` - Toggle rule enabled/disabled
- `DELETE /api/networks/:networkId/rules/:id` - Delete rule

## Data Models

### Network
```typescript
{
  _id: ObjectId
  name: string (required)
  cidr?: string
  createdAt: Date
  updatedAt: Date
}
```

### Device
```typescript
{
  _id: ObjectId
  networkId: ObjectId (indexed)
  ip: string (required, indexed)
  hostname?: string
  mac?: string
  vendor?: string
  os?: string
  tags: string[]
  lastSeenAt?: Date
  createdAt: Date
  updatedAt: Date
}
```

### BlockingRule
```typescript
{
  _id: ObjectId
  networkId: ObjectId (indexed)
  name: string (required)
  enabled: boolean
  type: 'DOMAIN' | 'SERVICE'
  target: {
    domains?: string[]  // For DOMAIN type
    ports?: number[]    // For SERVICE type
    protocol?: 'TCP' | 'UDP' | 'ANY'
  }
  deviceScope: {
    mode: 'ALL_DEVICES' | 'INCLUDE'
    deviceIds?: ObjectId[]
  }
  description?: string
  createdAt: Date
  updatedAt: Date
}
```

## Testing

The application includes comprehensive test coverage:

- **Frontend**: Component tests using Vitest + React Testing Library
- **Backend**: Unit tests and integration tests using Jest + Supertest + mongodb-memory-server

Run tests:
```bash
# Client tests
cd client && npm test

# Server tests
cd server && npm test

# All tests
npm run test:all
```

Note: Backend tests use `mongodb-memory-server` for isolated testing without requiring a running MongoDB instance.

## Production Build

### Frontend
```bash
cd client
npm run build
```

Output will be in `client/dist/`

### Backend
```bash
cd server
npm run build
```

Output will be in `server/dist/`

Start production server:
```bash
cd server
npm run start:prod
```

## Architecture Decisions

1. **Monorepo Structure**: Easier dependency management and code sharing
2. **Component Isolation**: Each component in its own folder for better maintainability
3. **Server-Side Pagination**: Essential for handling large datasets (10,000+ devices)
4. **TanStack React Query**: Provides efficient data fetching, caching, and state management
5. **Zod Validation**: Type-safe validation on both frontend and backend
6. **Swagger/OpenAPI**: Automatic API documentation generation
7. **Debounced Search**: Reduces API calls and improves performance
8. **Type Safety**: Full TypeScript coverage prevents runtime errors
9. **Test Coverage**: Every file has tests ensuring reliability
10. **mongodb-memory-server**: Isolated testing without external dependencies

## Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running: `mongosh` or check `brew services list`
- Verify connection string in `.env` file
- Check MongoDB logs for errors

### Port Already in Use
- Change `PORT` in server `.env` file
- Change port in `client/vite.config.ts`

### Build Errors
- Clear `node_modules` and reinstall: `rm -rf node_modules && npm install`
- Check Node.js version: `node --version` (should be 18+)

## License

ISC

## Contributing

This is a production-ready reference implementation. When extending:

1. Follow the folder structure rules strictly
2. Add tests for all new code
3. Maintain TypeScript types
4. Keep components isolated
5. No inline styles - use `.sx.ts` files

