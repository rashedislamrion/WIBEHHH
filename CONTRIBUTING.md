# Contributing to PEPTIQUES HARITAKI – Third Eye

Thank you for your interest in contributing to this project.

## Development Workflow

1. Fork the repository and create a feature branch from `main`.
2. Install dependencies:
   ```bash
   npm ci
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Make your changes, keeping code modular and TypeScript-strict.
5. Run linting and production build checks before opening a pull request:
   ```bash
   npm run lint
   npm run build
   ```

## Content & Configuration Changes

- To update website copy or image metadata, edit `lib/content.ts`.
- To update the checkout URL or site-wide configuration, edit `lib/config.ts`.

## Pull Request Guidelines

- Write clear, concise commit messages (e.g., `feat: ...`, `fix: ...`, `docs: ...`).
- Ensure no secrets, `.env` files, or build artifacts (`node_modules/`, `.next/`) are committed.
