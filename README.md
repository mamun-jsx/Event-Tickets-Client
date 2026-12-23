# TickPluse — Event Tickets Client (Frontend)

**TickPluse** is a full-stack event discovery and ticket booking platform where attendees can browse live events, reserve seats, and pay securely online via Stripe. Event organizers can create and manage their events, while admins oversee users, organizers, events, and platform-wide transactions from role-based dashboards.

- **Live Frontend URL:** https://event-tickets-client-six.vercel.app
- **Live Backend API URL:** https://event-tickets-server.vercel.app
- **Frontend Repository:** https://github.com/mamun-jsx/Event-Tickets-Client
- **Backend Repository:** https://github.com/mamun-jsx/Event-Tickets-server

---

## Problem Statement

Finding trusted local events, checking real-time seat availability, and managing event capacity without double booking is often fragmented across manual forms and social posts. **TickPluse** solves this by providing a unified platform with role-based dashboards, server-verified Stripe payments, and atomic seat updates.

---

## How to Setup Locally

1. **Clone the repository:**
   ```bash
   git clone https://github.com/mamun-jsx/Event-Tickets-Client.git
   cd Event-Tickets-Client
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create `.env.local` in the root folder:**
   ```env
   NEXT_PUBLIC_API_URL=http://localhost:5001
   NEXT_PUBLIC_GOOGLE_CLIENT_ID=your_google_oauth_client_id
   ```
   *(Make sure the backend server is running on `http://localhost:5001`.)*

4. **Start the development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Tech Stack

- **Framework:** Next.js 16 (App Router, Turbopack, Parallel Routes, `proxy.ts`)
- **Language:** TypeScript & React 19
- **Styling & UI:** Tailwind CSS v4 + DaisyUI v5
- **Authentication:** JWT + `httpOnly` Cookies + Google OAuth (`@react-oauth/google`)
- **Data Fetching & Caching:** TanStack Query (`@tanstack/react-query`)
- **Alerts & Modals:** SweetAlert2 (`AppAlert`)
- **Deployment:** Vercel

---

## File & Folder Structure

```text
event-tickets-client/
├── proxy.ts                              # Route protection & auth redirect guard
├── context/
│   └── AuthContext.tsx                   # Global user & JWT auth state
├── lib/
│   ├── api.ts                            # Reusable fetchClient (GET, POST, PUT, PATCH, DELETE)
│   └── alert.ts                          # Global SweetAlert2 helper (AppAlert)
├── query/
│   ├── booking.query.ts                  # TanStack Query hooks for bookings
│   ├── dashboard.query.ts                # TanStack Query hook for role-based stats
│   ├── event.query.ts                    # TanStack Query hooks for events
│   └── user.query.ts                     # TanStack Query hook for users
├── types/
│   ├── booking.type.ts
│   ├── clientError.type.ts
│   ├── event.type.ts
│   └── user.type.ts
├── components/
│   ├── Admin-Components/
│   │   ├── AdminOverview.tsx
│   │   ├── EventsManagementTable.tsx
│   │   ├── OrganizersManagementView.tsx
│   │   ├── PaymentsManagementTable.tsx
│   │   └── UsersManagementTable.tsx
│   ├── Attendee-Components/
│   │   ├── AttendeeOverview.tsx
│   │   └── MyTicketsList.tsx
│   ├── Event-Form/
│   │   ├── CreateEventForm.tsx
│   │   ├── ManageEventClient.tsx
│   │   ├── MyEventsTable.tsx
│   │   ├── OrganizerOverview.tsx
│   │   └── UpdateEventForm.tsx
│   ├── Providers/
│   │   └── QueryProvider.tsx
│   ├── SignUp-SignIn/
│   │   ├── LoginForm.tsx
│   │   ├── LoginWithGoogle.tsx
│   │   └── Register.tsx
│   ├── BrandAmbassadorSection.tsx
│   ├── Collaboration.tsx
│   ├── ConcertSection.tsx
│   ├── DashboardShell.tsx
│   ├── EventCard.tsx
│   ├── EventDetailsClient.tsx
│   ├── FeatureEvents.tsx
│   ├── Footer.tsx
│   ├── Navbar.tsx
│   ├── Pagination.tsx
│   ├── UpCommingCollaboration.tsx
│   └── UserProfileCard.tsx
└── app/
    ├── layout.tsx                        # Root layout (QueryProvider + AuthProvider)
    ├── globals.css                       # Global Tailwind v4 & DaisyUI theme tokens
    ├── not-found.tsx                     # Custom 404 page
    ├── (public)/
    │   ├── layout.tsx                    # Public Navbar + Footer
    │   ├── page.tsx                      # Home page
    │   ├── about/page.tsx                # About Us + FAQ Accordion
    │   ├── events/page.tsx               # Events listing (search, filter, sort, pagination)
    │   ├── events/[id]/page.tsx          # Event details & Stripe checkout
    │   ├── payment/success/page.tsx      # Stripe payment verification page
    │   ├── login/page.tsx
    │   └── register/page.tsx
    └── (dashboard)/
        └── dashboard/
            ├── layout.tsx                # Parallel route dashboard shell
            ├── page.tsx
            ├── default.tsx
            ├── @attendee/                # Attendee overview & My Tickets
            ├── @organizer/               # Organizer overview & Manage Events
            └── @admin/                   # Admin overview, Users, Organizers, Events, Payments
```

---

## Roles & Features

- **Attendee:** Browse events with search/filter/sort/pagination, book tickets via Stripe Checkout, view ticket & payment history (`/dashboard/my-ticket`), and cancel bookings to restore seats.
- **Organizer:** Create, edit, and delete their own events (`/dashboard/manage-event`) and view personal ticket sales & revenue stats.
- **Admin:** View all users, change roles, block/unblock users (`/dashboard/manage-users`), inspect organizers & their events (`/dashboard/manage-organizer`), manage all events (`/dashboard/manage-events`), and monitor all payments (`/dashboard/manage-payments`).

---

## Test Login Credentials

| Role | Email | Password |
| :--- | :--- | :--- |
| **Admin** | `superadmin@gmail.com` | `Crazyboy#01@` |
| **Organizer** | `dynamicorg@gmail.com` | `Crazyboy#01@` |
| **Attendee** | `sami@gmail.com` | *(or register a new account)* |

---

## Token Storage & Design Decisions

- **Where the JWT Token is Stored and Why:**
  - The backend issues a signed JWT and sets it as an `httpOnly` cookie (`token`) on login, while the frontend stores the authenticated user profile and token in `AuthContext` (`localStorage` + a lightweight `client_token` cookie for Next.js `proxy.ts` route guards) and sends `Authorization: Bearer <token>` on API requests. This ensures authentication works reliably across cross-origin deployments (Vercel frontend + Vercel backend) while keeping Next.js route protection fast.
- **Key Design Decision (Next.js Parallel Routes + TanStack Query):**
  - Instead of building separate dashboard URLs for every role, `/dashboard` uses Next.js App Router **Parallel Routes** (`@attendee`, `@organizer`, `@admin`). Based on the authenticated `user.role`, `DashboardShell` renders the matching role workspace seamlessly under one clean URL structure.
