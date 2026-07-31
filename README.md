# Airbnb Clone (React + Vite)

A front-end clone of Airbnb's homepage UI, built with React and Vite.

## Features
- Sticky nav bar with logo, search pill, and account menu
- Scrollable category filter bar (Amazing views, Cabins, Beachfront, etc.)
- Responsive listing grid with cards (image, guest-favorite badge, like button, rating, price)
- **Room detail pages** (`/rooms/:id`) — click any listing to open its own page with:
  - Photo gallery (hero + 4 supporting shots)
  - Host info, guest/bedroom/bath counts, Superhost badge
  - Description
  - "Offers on this stay" claims (free cancellation, self check-in, rare find, etc.)
  - "What this place offers" amenities grid
  - **Meet your host team** — the primary host plus 1-2 co-hosts (each with their own photo, role, and bio), unique per listing
  - **Reviews** — overall rating breakdown (cleanliness, accuracy, check-in, communication, location, value) plus a grid of individual guest reviews, unique per listing
  - Interactive two-month **booking calendar** to pick check-in/check-out dates
  - Sticky booking card with live price breakdown (nightly rate × nights, cleaning fee, service fee, total)
- Footer with link columns
- Fully responsive down to mobile

## Getting started

```bash
npm install
npm run dev
```

Then open the printed local URL (usually http://localhost:5173).

## Build for production

```bash
npm run build
npm run preview
```

## Project structure

```
src/
  components/
    Navbar.jsx
    Categories.jsx
    ListingCard.jsx
    Calendar.jsx       # two-month date-range picker used on room pages
    Footer.jsx
  pages/
    Home.jsx           # homepage (categories + listings grid)
    ListingDetail.jsx  # /rooms/:id — gallery, amenities, offers, booking card
  data/
    listings.js        # mock listing + category data (images, amenities, offers, etc.)
  App.jsx               # routes
  App.css               # all component + page styling
  main.jsx
```

## Notes
- Listing images are pulled from Unsplash at runtime — an internet connection is needed when running the dev server.
- This is a front-end-only clone (no backend, auth, or real booking flow). Swap `src/data/listings.js` for a real API call to wire it up to actual data.
