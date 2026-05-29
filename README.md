# React Assignment - Aforro Dashboard

A modern React dashboard application built with TypeScript and Vite.

## Prerequisites

Before you begin, ensure you have the following installed on your system:
- **Node.js** (v16 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js)
- **Git** - [Download here](https://git-scm.com/)

## Setup Instructions

### Step 1: Clone the Project
```bash
git clone <repository-url>
cd react_assignment_aforro
```

### Step 2: Install Dependencies
```bash
npm install
```
This will install all required packages listed in `package.json`.

### Step 3: Start Development Server
```bash
npm run dev
```
The application will start on `http://localhost:5173` (or another available port if 5173 is in use).

---

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start the development server with hot reload |
| `npm run build` | Build the project for production |
| `npm run lint` | Run ESLint to check code quality |
| `npm run preview` | Preview the production build locally |

---

## Project Structure

```
src/
├── components/
│   ├── Headers/
│   │   ├── sidebar/
│   │   └── topnavbar/
│   ├── sections/
│   │   ├── customer-satisfaction/
│   │   ├── insights/
│   │   ├── revenue/
│   │   ├── sales/
│   │   ├── salesmap/
│   │   ├── target/
│   │   ├── top-products/
│   │   └── volumeservices/
│   └── statscard/
├── pages/
│   └── dashboard/
├── data/
├── App.tsx
└── main.tsx
```

---

## Quick Start (One Command)

If you prefer to run everything in one command:
```bash
npm install && npm run dev
```

---

## Troubleshooting

- **Port already in use**: The dev server will automatically use another port if 5173 is taken
- **npm install fails**: Try clearing npm cache with `npm cache clean --force` and retry
- **Module not found errors**: Make sure all dependencies are installed by running `npm install`

---

## Notes

- This project uses **Vite** for fast development and build processes
- **TypeScript** is configured for type safety
- **ESLint** is configured for code quality checks