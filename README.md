# MetLink Realtime Webapp

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)


A modern, responsive web application for viewing real-time MetLink station information. Designed with a premium, minimalist Apple-style aesthetic.

## Features

*   **Real-time Information**: View up-to-date departure times and delays for MetLink services.
*   **Station Management**: Easily add stations by their ID and remove them when no longer needed.
*   **Detailed Departures**: See destination, direction (inbound/outbound), vehicle features (wheelchair access), and precise arrival times.
*   **Visual Status**: Clear visual indicators for on-time and delayed services.
*   **Responsive Design**: Optimized for both desktop and mobile devices with a touch-friendly interface.
*   **Auto-refresh**: Data automatically refreshes to keep you informed.

## System Design

### Architecture
*   **Frontend**: Built with [React](https://react.dev/) and [TypeScript](https://www.typescriptlang.org/) for a robust and type-safe codebase.
*   **Build Tool**: [Vite](https://vitejs.dev/) for fast development and optimized production builds.
*   **Styling**: [Tailwind CSS](https://tailwindcss.com/) for utility-first styling, following a strict design system with an 8pt grid and specific color palette.
*   **UI Components**: Utilizes Radix UI primitives for accessible and unstyled components, customized with Tailwind.
*   **State Management**: React's built-in state management for handling station lists and data fetching.
*   **Icons**: [Lucide React](https://lucide.dev/) for consistent and scalable SVG icons.

### Key Design Principles
*   **Modern Minimalism Premium**: Focus on content with a clean, distraction-free interface.
*   **Accessibility**: High contrast ratios (WCAG AA/AAA) and proper semantic HTML.
*   **Performance**: Optimized assets and efficient re-rendering.

## Getting Started

### Prerequisites
*   Node.js (Latest LTS recommended)
*   pnpm (Package Manager)

### Installation

1.  Clone the repository:
    ```bash
    git clone <repository-url>
    cd metlink-realtime-webapp
    ```

2.  Navigate to the application directory:
    ```bash
    cd transit-app
    ```

3.  Install dependencies:
    ```bash
    pnpm install
    ```

### Running Locally

Start the development server:
```bash
pnpm dev
```
The application will be available at `http://localhost:5173` (or the port shown in your terminal).

### Building for Production

Build the application for production:
```bash
pnpm build
```

Preview the production build:
```bash
pnpm preview
```

## Project Structure

```
metlink-realtime-webapp/
├── transit-app/          # Main application source code
│   ├── src/              # React components, hooks, and services
│   ├── public/           # Static assets
│   └── ...               # Config files (vite.config.ts, tailwind.config.js, etc.)
├── docs/                 # Design specifications and documentation
└── README.md             # This file
```
