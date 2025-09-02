# Next.js Portfolio - Pages Router Version

This is a beautiful, colorful portfolio web app built with React, Next.js (Pages Router), Tailwind CSS, and TypeScript.

## Features
- Pages Router structure (`pages` directory)
- Modern UI with Tailwind CSS
- Unit tests for all main pages and components
- Dockerfile for minimal deployment
- Jenkinsfile for CI/CD pipeline

## Getting Started

### Install dependencies
```bash
npm ci
```

### Run the development server
```bash
npm run dev
```

### Build for production
```bash
npm run build
```

### Run tests
```bash
npm test
```

### Build and run with Docker
```bash
docker build -t pages-router-app .
docker run -p 3000:3000 pages-router-app
```

### CI/CD with Jenkins
The Jenkinsfile automates install, test, build, and Docker image creation.

## Project Structure
- `pages/` - Next.js Pages Router routes
- `components/` - Shared React components
- `__tests__/` - Unit tests for pages and components
- `public/` - Static assets
- `Dockerfile` - Container build instructions
- `Jenkinsfile` - CI/CD pipeline

## App Router vs Pages Router: Key Differences

| Feature                | App Router (app/)                | Pages Router (pages/)              |
|------------------------|----------------------------------|------------------------------------|
| Routing                | File-based, nested layouts        | File-based, flat structure         |
| Layouts                | Powerful nested layouts           | Only `_app.tsx` and `_document.tsx`|
| Data Fetching          | Server Components, async/await    | getServerSideProps/getStaticProps  |
| File Structure         | `app/` directory, flexible        | `pages/` directory, flat           |
| Global CSS Import      | In `app/layout.tsx`               | Only in `pages/_app.tsx`           |
| API Routes             | `app/api/`                        | `pages/api/`                       |
| Dynamic Routing        | `[param]` folders, colocation     | `[param].tsx` files                |
| React Server Components| Supported                         | Not supported                      |
| Use Cases              | Recommended for new projects      | Legacy, still supported            |

### In This Project
- **App Router**: Uses the `app/` directory, nested layouts, and server components. More modern and flexible.
- **Pages Router**: Uses the `pages/` directory, classic Next.js routing, and only `_app.tsx` for global styles. Simpler, but less powerful for complex layouts.

---

**Created by a senior front-end engineer.**
