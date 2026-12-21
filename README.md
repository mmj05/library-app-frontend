# Lendly: Frontend

React + TypeScript single-page app for the Lendly library management system. Live at https://d1xkx3ojykrl9.cloudfront.net. See the [top-level README](https://github.com/mmj05/library-app) for the full architecture.

Backend API: [library-app-backend](https://github.com/mmj05/library-app-backend).

> **Payments are simulated.** The fee page walks through a payment flow, but no card is charged and no payment provider is called. Paying a fee just clears the balance.

## Features

**Members**
- Browse and search books by title or category
- Generated cover art for every book (`layouts/Utils/BookCover.tsx` draws an SVG from the title, author and category; uploaded images are still used when present)
- Book details, star ratings and reviews
- Check out up to 5 books, renew, return, and view borrowing history
- Message the library, with an unread badge in the navbar when an admin replies

**Admins**
- Add books, change copy counts, delete books
- Answer member questions, with a badge for new questions

## Tech

React 18, TypeScript, React Router, Axios (with a JWT interceptor), Bootstrap 5, React Context for auth and unread counts, Create React App.

## Run locally

Prerequisites: Node 18+ and the backend running on port 8080 (see the backend README).

```bash
npm install
REACT_APP_API=http://localhost:8080/api npm start
```

Open http://localhost:3000.

`REACT_APP_API` is the API base URL. In production it is `/api`, because CloudFront serves the app and the API from one domain.

## Scripts

| Command | What it does |
|---|---|
| `npm start` | Dev server with hot reload |
| `npm run build` | Production build into `build/` |
| `npx tsc --noEmit` | Type check (also run in CI) |
| `npm test` | Test runner |

## Project structure

```
src/
├── Auth/                  # Login and register forms
├── components/            # ProtectedRoute
├── context/               # AuthContext (JWT session), UnreadContext (message badges)
├── layouts/
│   ├── HomePage/
│   ├── SearhBooksPage/    # Search and filter
│   ├── BookCheckoutPage/  # Details, reviews, checkout
│   ├── ShelfPage/         # Current loans and history
│   ├── MessagesPage/      # Ask the library, view responses
│   ├── ManageLibraryPage/ # Admin: add book, quantities, messages
│   ├── PaymentPage/       # Simulated fee payment
│   ├── NavbarAndFooter/
│   └── Utils/             # BookCover, UnreadBadge, pagination, spinners
├── lib/                   # API config and ApiService (axios)
└── models/                # TypeScript models
```

## Authentication

Login returns a JWT that is stored in `localStorage` and attached to every request by an Axios interceptor. `ProtectedRoute` guards member pages and the admin page. An expired or rejected token logs the user out.

## Deploying

CI type-checks and builds on every push. Deployment is manual: build with `REACT_APP_API=/api`, sync `build/` to the S3 bucket, and invalidate the CloudFront distribution.
