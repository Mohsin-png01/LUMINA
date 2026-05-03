# NOVA.store (React E-commerce)

Modern, responsive e-commerce UI built with **React + Vite + Tailwind CSS** with **Framer Motion** animations.

## Features

- Multi-page app: Home, Shop, Product Details, Wishlist, Cart, Checkout
- Smooth page transitions + animated cart drawer
- Product filtering, sorting, and search
- Cart + wishlist persisted in `localStorage` (no database)
- Internet images (Unsplash) used for products + hero sections

## Run locally

```bash
npm install
npm run dev
```

Then open the URL shown in the terminal (usually `http://localhost:5173/`).

## Notes

- This is a **UI-only** storefront (no payments, no backend, no database).
- Product data lives in `src/data/products.js`.

# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
