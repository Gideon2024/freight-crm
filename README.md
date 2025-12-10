# Freight CRM

A lightweight CRM web application for freight brokerage built with Next.js, TypeScript, Prisma, and SQLite.

## Features

- **Carrier Management**: View, add, edit, and delete carriers
- **Contact Management**: Manage contacts for each carrier with full CRUD operations
- **Search & Filter**: Search contacts and filter by region
- **Clean UI**: Modern, responsive interface built with TailwindCSS
- **Fixed Sidebar**: Easy navigation with a persistent carrier list

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Database**: SQLite (via Prisma)
- **ORM**: Prisma
- **Styling**: TailwindCSS

## Project Structure

```
├── app/
│   ├── api/
│   │   ├── carriers/
│   │   │   ├── [id]/
│   │   │   │   └── route.ts      # GET, PUT, DELETE for single carrier
│   │   │   └── route.ts          # GET, POST for carriers
│   │   └── contacts/
│   │       ├── [id]/
│   │       │   └── route.ts      # GET, PUT, DELETE for single contact
│   │       ├── regions/
│   │       │   └── route.ts      # GET all unique regions
│   │       └── route.ts          # GET, POST for contacts
│   ├── globals.css               # Global styles
│   ├── layout.tsx                # Root layout
│   └── page.tsx                  # Main page
├── components/
│   ├── CarrierSidebar.tsx        # Left sidebar with carrier list
│   ├── CarrierForm.tsx           # Form for adding/editing carriers
│   ├── ContactList.tsx           # Main panel with contact list
│   └── ContactForm.tsx           # Form for adding/editing contacts
├── lib/
│   └── prisma.ts                 # Prisma client singleton
├── prisma/
│   ├── schema.prisma             # Database schema
│   └── seed.ts                   # Seed data script
└── package.json
```

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Set up the database**:
   ```bash
   npx prisma generate
   npx prisma db push
   ```

3. **Seed the database** (optional):
   ```bash
   npm run db:seed
   ```

4. **Start the development server**:
   ```bash
   npm run dev
   ```

5. **Open your browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run db:push` - Push Prisma schema to database
- `npm run db:seed` - Seed database with sample data
- `npm run db:studio` - Open Prisma Studio (database GUI)

## Database Schema

### Carrier
- `id` (String, Primary Key)
- `name` (String, Required)
- `mcNumber` (String, Required) - MC (Motor Carrier) number
- `notes` (String, Optional)
- `createdAt` (DateTime)
- `updatedAt` (DateTime)

### Contact
- `id` (String, Primary Key)
- `carrierId` (String, Foreign Key to Carrier)
- `name` (String, Required)
- `email` (String, Required)
- `phone` (String, Required)
- `region` (String, Required)
- `createdAt` (DateTime)
- `updatedAt` (DateTime)

## API Routes

### Carriers

- `GET /api/carriers` - Get all carriers
- `POST /api/carriers` - Create a new carrier
- `GET /api/carriers/[id]` - Get a single carrier
- `PUT /api/carriers/[id]` - Update a carrier
- `DELETE /api/carriers/[id]` - Delete a carrier

### Contacts

- `GET /api/contacts?carrierId=[id]&region=[region]` - Get contacts (with optional filters)
- `POST /api/contacts` - Create a new contact
- `GET /api/contacts/[id]` - Get a single contact
- `PUT /api/contacts/[id]` - Update a contact
- `DELETE /api/contacts/[id]` - Delete a contact
- `GET /api/contacts/regions` - Get all unique regions

## Usage

1. **View Carriers**: The left sidebar displays all carriers. Click on a carrier to view its contacts.

2. **Add Carrier**: Click the "+ Add Carrier" button in the sidebar, fill in the form, and submit.

3. **Edit Carrier**: Click the edit icon (or double-click) on a carrier (feature can be extended).

4. **Delete Carrier**: Click the "×" button on a carrier card to delete it.

5. **Add Contact**: Select a carrier first, then click "+ Add Contact" in the main panel.

6. **Edit Contact**: Click the "Edit" button on any contact card.

7. **Delete Contact**: Click the "Delete" button on any contact card.

8. **Search Contacts**: Use the search box to filter contacts by name, email, or phone.

9. **Filter by Region**: Use the region dropdown to filter contacts by region.

## Environment Variables

Create a `.env` file in the root directory:

```
DATABASE_URL="file:./dev.db"
```

For production, you can use PostgreSQL by changing the `DATABASE_URL` and updating the Prisma schema to use `postgresql` instead of `sqlite`.

## Extending the Application

The codebase is structured to be easily extensible:

- **Add new fields**: Update the Prisma schema, run `npx prisma db push`, and update the forms/components
- **Add new features**: Create new API routes in `app/api/` and corresponding components
- **Customize styling**: Modify TailwindCSS classes in components or extend the theme in `tailwind.config.ts`

## Progressive Web App (PWA)

This application is configured as a Progressive Web App, meaning it can be installed on devices:

- **Desktop:** Look for install icon in browser address bar
- **Mobile:** "Add to Home Screen" option in browser menu
- Works offline (with service worker caching)
- Appears like a native app

### PWA Features:
- ✅ Service worker for offline support
- ✅ Installable on devices
- ✅ App manifest configured
- ⚠️ **Icons needed:** Add `icon-192x192.png` and `icon-512x512.png` to `public` folder (see `public/ICON_INSTRUCTIONS.md`)

## Deployment

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed deployment instructions to:
- Vercel
- Railway
- Render
- DigitalOcean
- Self-hosted options

## License

MIT

