# ZAYNAP YAMAN — Photographer Portfolio & Booking System

A modern web application for a professional photographer, featuring portfolio showcase, service booking, e-commerce shop, and client management.

## Features

- **Portfolio Gallery** — Showcase photography projects with image optimization
- **Service Booking** — Clients can book photography sessions with real-time availability
- **E-commerce Shop** — Sell photography products and prints
- **Client Dashboard** — Manage bookings, orders, and profile
- **Admin Panel** — Full CMS for managing services, portfolio, products, orders, and settings
- **Payment Integration** — Prepayment system for bookings with card payment simulation

## Tech Stack

- **Backend**: Laravel 13 (PHP 8.3)
- **Frontend**: React (TypeScript) + Inertia.js + Tailwind CSS
- **Database**: SQLite (local) / PostgreSQL (production)
- **Build Tool**: Vite
- **Testing**: Pest

## Getting Started

### Prerequisites

- PHP 8.3+
- Composer
- Node.js 20+
- npm

### Installation

```bash
cd app
composer setup
npm run build
```

This will:
1. Install Composer dependencies
2. Create `.env` from `.env.example`
3. Generate application key
4. Run database migrations
5. Install npm packages
6. Build frontend assets

### Development

```bash
# Terminal 1: Start Laravel development server + Vite
composer run dev

# Or run individually:
php artisan serve        # Backend server
npm run dev             # Frontend hot-reload
php artisan queue:work  # Queue worker
php artisan pail        # Log viewer
```

### Testing

```bash
composer run test
```

## Project Structure

```
app/
├── app/
│   ├── Http/Controllers/     # Request handlers
│   │   ├── Admin/            # Admin panel controllers
│   │   ├── Auth/             # Authentication controllers
│   │   └── Client/           # Client dashboard controllers
│   ├── Models/               # Eloquent models
│   ├── Enums/                # PHP enums (statuses, roles)
│   └── Services/             # Business logic services
├── resources/
│   ├── js/                   # React components & pages
│   │   ├── Pages/            # Inertia page components
│   │   ├── Components/       # Reusable UI components
│   │   ├── Layouts/          # Page layouts
│   │   ├── hooks/            # Custom React hooks
│   │   └── types/            # TypeScript type definitions
│   └── css/                  # Tailwind CSS styles
├── routes/
│   ├── web.php               # Main application routes
│   └── auth.php              # Authentication routes
├── database/
│   └── migrations/           # Database schema migrations
└── public/                   # Public assets
```

## Key Models

| Model | Purpose |
|-------|---------|
| `User` | Users with role-based access (admin/client) |
| `Service` | Photography services with pricing |
| `Booking` | Client bookings with time slots and status tracking |
| `Product` | Shop products with images |
| `ShopOrder` | Customer orders |
| `Cart` / `CartItem` | Shopping cart (guest + authenticated) |
| `Payment` | Payment records (polymorphic) |
| `PortfolioProject` | Portfolio projects with images |
| `Testimonial` | Client reviews |
| `Setting` | Site-wide key-value settings |

## Deployment

### Production Server

1. Set `APP_ENV=production` and `APP_DEBUG=false` in `.env`
2. Configure production database (PostgreSQL recommended)
3. Run `composer install --no-dev --optimize-autoloader`
4. Run `npm run build` for production assets
5. Set up Nginx with PHP-FPM
6. Configure queue worker (Supervisor recommended)

### Environment Variables

| Variable | Description |
|----------|-------------|
| `APP_NAME` | Site name (default: "ZAYNAP YAMAN") |
| `DB_CONNECTION` | Database driver (`sqlite` or `pgsql`) |
| `SESSION_DRIVER` | Session storage (`database` recommended) |
| `MAIL_MAILER` | Email delivery method |

## License

Proprietary — All rights reserved.
