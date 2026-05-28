# Implementation Plan - Uber-style Service Marketplace

Build a multi-purpose platform that allows users to book on-demand services (like car washing), access a premium information section ($1 fee), and post/view job offers.

## Scope Summary
- **Service Booking (Uber-style):** A map-based or list-based interface to find and book local services (focusing on car washing).
- **Premium Information Hub:** A section for "world wide information" gated by a $1 payment simulation.
- **Job Board:** A simple section for posting and viewing job offers.
- **Client-side Persistence:** Use `localStorage` to simulate a database for services, jobs, and user "payments".

## Non-Goals
- Real payment processing (Stripe/PayPal integration). We will simulate the $1 payment.
- Real-time GPS tracking (Uber-style). We will simulate location data.
- Server-side authentication or database persistence (per session constraints).

## Assumptions & Open Questions
- **Assumption:** The "Uber-style" request implies a mobile-first UI with service providers and customers.
- **Question:** Is the $1 information section a one-time fee or per-access? (Plan: Simulate a one-time unlock for simplicity).

## Affected Areas
- **Frontend:** React with Tailwind CSS (already initialized).
- **Navigation:** Multi-tab or Sidebar navigation to switch between Services, Info, and Jobs.
- **Data Layer:** `localStorage` for storing mock service requests, job posts, and "paid" status.

## Phases & Deliverables

### Phase 1: Foundation & Layout (Frontend Engineer)
- Setup React Router for navigation (`/services`, `/info`, `/jobs`, `/profile`).
- Create a responsive Layout component with a bottom navigation bar (mobile-first) or sidebar (desktop).
- Deliverables: Basic routing and shell UI.

### Phase 2: Uber-style Service Marketplace (Frontend Engineer)
- **Service Discovery:** A view listing available car wash providers (mock data).
- **Booking Flow:** A simple form to request a service, including location (simulated) and time.
- **Active Bookings:** A view for users to see their current and past service requests (stored in `localStorage`).
- Deliverables: Functional booking system for car washing.

### Phase 3: Premium Information Section (Frontend Engineer)
- **Information Gate:** A landing page describing the "World Wide Information" value.
- **Payment Simulation:** A "Pay $1" button that triggers a success state and saves `infoAccess: true` to `localStorage`.
- **Content View:** The actual information hub (curated mock data/news) accessible only if paid.
- Deliverables: Gated content area with simulated payment.

### Phase 4: Job Board (Frontend Engineer)
- **Job List:** A clean list of job offers with filters.
- **Posting Form:** A dialog or page to submit a new job offer (Title, Description, Company, Salary).
- Deliverables: Working job board for posting and viewing.

### Phase 5: Polishing & Data Management (Quick Fix Engineer)
- Refine styling using Tailwind and UI components.
- Ensure all forms have validation.
- Add "Clear Data" option in profile for testing.
- Deliverables: Polished UI and robust local data handling.

## Sequencing Constraints
- Phase 1 must be completed before others.
- Phase 2, 3, and 4 can be worked on in parallel, but ideally in order.
- Phase 5 is the final cleanup.
