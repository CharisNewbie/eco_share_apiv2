# Eco Share API v2

Platform Rental Peralatan Elektronik - Full Stack Application

## Tech Stack

### Backend
- **Runtime:** Node.js
- **Framework:** Express.js
- **ORM:** Sequelize
- **Database:** MySQL
- **Auth:** JWT (JSON Web Token)

### Frontend
- **Framework:** Vue 3
- **Build Tool:** Vite
- **Styling:** Tailwind CSS
- **State:** Pinia
- **Charts:** Chart.js

## Project Structure

```
eco_share_apiv2/
├── backend/
│   ├── src/
│   │   ├── config/        # Database config
│   │   ├── controllers/   # Route handlers
│   │   ├── middleware/     # Auth & role guards
│   │   ├── models/        # Sequelize models
│   │   ├── routes/        # API routes
│   │   ├── services/      # Business logic
│   │   ├── utils/         # Helper functions
│   │   └── app.js         # Entry point
│   ├── tests/
│   ├── package.json
│   └── .env
├── frontend/
│   ├── src/
│   │   ├── api/           # Axios API calls
│   │   ├── assets/        # Static assets
│   │   ├── components/    # Vue components
│   │   ├── composables/   # Vue composables
│   │   ├── router/        # Vue Router
│   │   ├── stores/        # Pinia stores
│   │   ├── views/         # Page components
│   │   ├── style.css      # Global styles
│   │   └── App.vue        # Root component
│   ├── package.json
│   └── vite.config.js
├── database/
│   └── eco_share.sql      # Database schema & seed
├── package.json            # Root package.json
└── README.md
```

## Getting Started

### Prerequisites
- Node.js >= 18
- MySQL (MAMP/XAMPP)
- npm or yarn

### Installation

```bash
# Install all dependencies
npm run install:all
```

### Database Setup

1. Start MySQL (MAMP/XAMPP)
2. Import database:
```bash
npm run db:import
```
Or import `database/eco_share.sql` via phpMyAdmin.

### Development

```bash
# Run both backend & frontend
npm run dev

# Run separately
npm run dev:backend    # http://localhost:3000
npm run dev:frontend   # http://localhost:5173
```

### Build

```bash
npm run build
```

## API Endpoints

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register new user |
| POST | /api/auth/login | Login |
| GET | /api/auth/profile | Get profile |
| PUT | /api/auth/profile | Update profile |

### Items
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/items | List all items |
| GET | /api/items/:id | Get item detail |
| POST | /api/items | Create item (owner) |
| PUT | /api/items/:id | Update item (owner) |
| DELETE | /api/items/:id | Delete item (owner) |

### Rentals
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/rentals | List rentals |
| POST | /api/rentals | Create rental |
| PUT | /api/rentals/:id/status | Update status |

## Sample Accounts

| Email | Password | Role |
|-------|----------|------|
| admin@eco.com | password123 | admin |
| owner@eco.com | password123 | owner |
| renter@eco.com | password123 | renter |

## License

MIT
