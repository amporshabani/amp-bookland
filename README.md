<p align="center">
  <img src="./github/assets/logo.png" alt="Task App Logo" width="200" />
</p>

A full-featured, feature-based online bookstore built with Next.js — covering everything from browsing and filtering to cart, checkout, and a full user profile.

![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=next.js&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![React Query](https://img.shields.io/badge/React_Query-FF4154?style=for-the-badge&logo=reactquery&logoColor=white)
![Zustand](https://img.shields.io/badge/Zustand-433E38?style=for-the-badge)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![shadcn/ui](https://img.shields.io/badge/shadcn%2Fui-000000?style=for-the-badge)
![Zod](https://img.shields.io/badge/Zod-3E67B1?style=for-the-badge)
![React Hook Form](https://img.shields.io/badge/React_Hook_Form-EC5990?style=for-the-badge&logo=reacthookform&logoColor=white)

**🔗 Live Demo:** [amp-bookland.ir](https://amp-bookland.ir)

---

## Table of Contents

- [Screenshots](#screenshots)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Rendering Strategy](#rendering-strategy)
- [Getting Started](#getting-started)
- [Note on Backend](#note-on-backend)

---

## Screenshots

<!-- Add your screenshots here -->

| Home                            | Book Page                            | Profile                               |
| ------------------------------- | ------------------------------------ | ------------------------------------- |
| ![Home](./github/assets/home.png) | ![Book Page](./github/assets/book.png) | ![Profile](./github/assets/profile.png) |

| Cart                            | Categories                                  | Dark Mode                                 |
| ------------------------------- | ------------------------------------------- | ----------------------------------------- |
| ![Cart](./github/assets/cart.png) | ![Categories](./github/assets/categories.png) | ![Dark Mode](./github/assets/dark.png) |

---

## Features

- 🌗 **Light / Dark mode**
- 🧑‍💼 **Creator pages** — dedicated profile pages for translators, authors, and publishers
- 🛒 **Shopping cart** & full **checkout** flow
- 📖 **Book detail page**
- ❤️ **Wishlist / Favorites**
- 📂 **Categories** — a categories overview page, with each category having its own dedicated page listing its books
- 🗂️ **Collections** — curated shelves featured on the home page, each linking to its own full collection page
- 🔍 **Advanced filtering** — by price, availability, translator, author, publisher, and category
- 💬 **Comments system** — with nested replies and likes
- 💳 **Payment gateway integration** — Zibal (test/sandbox mode)
- 📦 **Order management**
- 👤 **User profile** — personal info, favorites, "My Comments" (all comments the user has left across every book), order history, and saved addresses
- 🌐 **Bilingual branding** — Persian and English logo variants
- 🏗️ **Feature-based architecture**
- 📱 **Fully responsive**
- 🔌 **Decoupled backend** — this repository is the frontend only, built to consume a separate REST API

---

## Tech Stack

| Category                | Technology                  |
| ----------------------- | --------------------------- |
| Framework               | Next.js (App Router), React |
| Language                | TypeScript                  |
| State Management        | Zustand                     |
| Data Fetching & Caching | TanStack React Query        |
| UI Components           | shadcn/ui                   |
| Styling                 | Tailwind CSS                |
| Forms                   | React Hook Form             |
| Validation              | Zod                         |

---

## Project Structure

```
app
app/(creators)
app/about-us
app/auth
app/books
app/cart
app/categories
app/checkout
app/collections
app/contact-us
app/profile
app/layout.tsx
app/page.tsx

features
features/address
features/auth
features/book
features/cart
features/category
features/collections
features/comment
features/creator
features/orders
features/profile
features/wishlist

providers
public
shared
shared/api
shared/components
shared/hooks
shared/lib
shared/types
```

Each feature module is self-contained (`api`, `components`, `hooks`, `schemas`, `types`, `index.ts`), keeping domains isolated and easy to navigate — inspired by the bulletproof-react feature-based architecture.

---

## Rendering Strategy

Bookland leans on Next.js's per-route rendering model rather than a single global strategy:

| Strategy                       | Routes                                                                                            |
| ------------------------------ | ------------------------------------------------------------------------------------------------- |
| **Static (SSG)**               | `/`, `/about-us`, `/contact-us`, `/auth/login`, `/auth/create-profile`, `/auth/verify-otp`        |
| **Static shell + CSR**         | `/cart`, `/checkout`, `/checkout/callback/*`, `/profile`                                          |
| **SSR** (dynamic, per-request) | `/[role]`, `/[role]/[slug]`, `/books`, `/categories`, `/categories/[slug]`, `/collections/[slug]` |
| **SSG + on-demand ISR**        | `/books/[slug]`                                                                                   |

- The **home page** is statically generated with **ISR**, revalidating every minute.
- **Book detail pages** are pre-rendered at build time via `generateStaticParams` for the top titles, with additional book pages generated on demand and cached.
- Pages driven by **filters, search params, or slugs** (`/books`, `/categories/[slug]`, `/collections/[slug]`, creator pages) are server-rendered on each request.
- **Personalized pages** — cart, checkout, and profile — ship as static shells; their actual content (cart items, order history, user data) is fetched client-side via React Query after hydration, since it depends on the authenticated user's session.

---


## Rendering Strategy
 
Bookland leans on Next.js's per-route rendering model rather than a single global strategy:
 
| Strategy | Routes |
|---|---|
| **Static (SSG)** | `/`, `/about-us`, `/contact-us`, `/auth/login`, `/auth/create-profile`, `/auth/verify-otp` |
| **Static shell + CSR** | `/cart`, `/checkout`, `/checkout/callback/*`, `/profile` |
| **SSR** (dynamic, per-request) | `/[role]`, `/[role]/[slug]`, `/books`, `/categories`, `/categories/[slug]`, `/collections/[slug]` |
| **SSG + on-demand ISR** | `/books/[slug]` |
 
- The **home page** is statically generated with **ISR**, revalidating every minute.
- **Book detail pages** are pre-rendered at build time via `generateStaticParams` for the top titles, with additional book pages generated on demand and cached.
- Pages driven by **filters, search params, or slugs** (`/books`, `/categories/[slug]`, `/collections/[slug]`, creator pages) are server-rendered on each request.
- **Personalized pages** — cart, checkout, and profile — ship as static shells; their actual content (cart items, order history, user data) is fetched client-side via React Query after hydration, since it depends on the authenticated user's session.
---
