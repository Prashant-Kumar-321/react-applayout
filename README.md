# React Layout App using CreateBrowserRouter and Outlet of React-router-dom package

A modern application layout built with React Router's layout patterns, demonstrating how to structure multi-page applications with persistent header and sidebar navigation using [createBrowserRouter](https://reactrouter.com/how-the-router-works/overview) and the [Outlet](https://reactrouter.com/en/main/components/outlet) component.

## Overview

This project showcases a practical implementation of nested routing architecture where a persistent layout wraps dynamic page content. The header and sidebar remain fixed while different page components render based on the active route, creating a seamless navigation experience without full-page reloads.

## File Structure

```
react-layout/
├── src/
│   ├── AppLayout/          App layout wrapper with header and sidebar
│   ├── components/         Individual page components and UI elements
│   ├── routes/             Router configuration with nested routes
│   ├── assets/             Images and static resources
│   ├── App.jsx             Entry component with RouterProvider
│   ├── main.jsx            React DOM render entry point
│   └── index.css           Tailwind CSS imports
├── public/                 Static files served at build root
├── vite.config.js          Vite build configuration with React and Tailwind plugins
├── eslint.config.js        Code quality linting rules
├── package.json            Dependencies and build scripts
└── index.html              HTML template
```

**Key directories:**
- **AppLayout/** - Contains the root layout component that applies a consistent structure across all pages
- **components/** - Modular components including Header, Sidebar, and page-specific content
- **routes/** - Centralized routing configuration using React Router's declarative API

## Interesting Techniques

- **[CSS Flexbox](https://developer.mozilla.org/en-US/docs/Learn/CSS/CSS_layout/Flexbox)** — Uses flex layout properties like `flex-col`, `justify-between`, and `flex-1` to create responsive, flexible layouts without media queries for many cases
- **[React Router Nested Routes](https://reactrouter.com/en/main/start/concepts)** — Demonstrates the pattern of defining child routes within a parent layout, keeping the AppLayout mounted while child content changes
- **[React Outlet Component](https://reactrouter.com/en/main/components/outlet)** — Placeholder component that renders the matched child route, enabling layout preservation during navigation
- **Utility-First CSS** — [Tailwind CSS](https://tailwindcss.com/) utility classes applied directly to HTML for rapid styling without writing custom CSS
- **Functional Component Composition** — React functional components with clean export patterns for easy module reuse


