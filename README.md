# GraphQL Storefront

A Next.js storefront that retrieves product and variant data from a GraphQL commerce provider. The project currently uses Mock.shop as its data source and is structured so the commerce provider can be replaced or extended.

## Features

- Product catalog
- Product detail pages with galleries, descriptions, and variant information
- Color and size selection with unavailable combinations disabled
- Client-side cart with quantity merging, item removal, and currency-aware subtotals
- Loading and not-found states for catalog and product pages
- GraphQL provider and data-mapping abstraction

## Tech Stack

- Next.js 16 and React 19
- TypeScript
- Tailwind CSS 4
- GraphQL
- Vitest and Testing Library
- pnpm

## Getting Started

Install dependencies:

```bash
pnpm install
```

Configure the GraphQL endpoint in `.env`:

```env
COMMERCE_GRAPHQL_ENDPOINT=https://mock.shop/api
```

The configured endpoint defaults to `https://mock.shop/api` when no environment variable is present.

Start the development server:

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000). The root route redirects to `/products`.

## Available Routes

- `/products` — product catalog
- `/products/[handle]` — product details
- `/cart` — cart contents and subtotal

## Commands

```bash
pnpm dev       # Start the development server
pnpm build     # Create a production build
pnpm start     # Start the production server
pnpm lint      # Run ESLint
pnpm test      # Run the Vitest suite once
pnpm test:watch # Run Vitest in watch mode
```

