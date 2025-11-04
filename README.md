# CRFT

<p align="center">
  <i>Poate anul asta castigam.</i>
</p>
<h4 align="center">
  <a href="#-what-is-this">What is this?</a>
  •
  <a href="#-tech-stack">Tech Stack</a>
  •
  <a href="#-getting-started">Getting Started</a>
  •
  <a href="#-license">License</a>
</h4>

## 🤔 What is this?

CRFT is a monorepo setup for building full-stack applications with a focus on modern technologies and a great developer experience. It comes with a pre-configured set of tools and packages to get you started quickly.

The project is structured as a monorepo using pnpm workspaces and is managed by Turbo.

### Included Packages

- **`apps/app`**: A React application built with Tanstack Start.
- **`packages/auth-kit`**: Authentication utilities using Better-Auth.
- **`packages/db`**: Database layer using Drizzle ORM.
- **`packages/theme`**: Shared theme and styling configurations.
- **`packages/ui`**: A set of reusable UI components.
- **`packages/utils`**: Shared utility functions.

## 🛠️ Tech Stack

- **Framework**: React (with Tanstack Start)
- **Styling**: Tailwind CSS
- **Database**: Drizzle ORM
- **Monorepo**: pnpm workspaces with Turborepo
- **Language**: TypeScript
- **Linting/Formatting**: Biome

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/en/) (v20.x recommended, see `.node-version`)
- [pnpm](https://pnpm.io/)

### Installation

1.  Clone the repository:
    ```bash
    git clone https://github.com/rizesql/crft-2025
    ```
2.  Install dependencies from the root of the project:
    ```bash
    pnpm install
    ```

### Development

To start the development server for the web app, run the following command from the root of the project:

```bash
pnpm turbo dev
```

### Other Commands

- **`pnpm format`**: Format all files in the project.
- **`pnpm lint`**: Lint all files in the project.
- **`pnpm typecheck`**: Run TypeScript to check for type errors.

## 📄 License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.
