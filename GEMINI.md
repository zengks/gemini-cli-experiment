# GEMINI Project Context

This document provides a comprehensive overview of the FoodSmash project, intended as instructional context for the Gemini CLI.

## Project Overview

FoodSmash is a demonstration web application built with Nuxt 3. The application is a platform for users to discover, share, and rate unique food combinations. Its primary purpose is to serve as a sample project for showcasing the capabilities of the Gemini CLI.

**Key Technologies:**
*   **Framework:** Nuxt 3 (a meta-framework for Vue.js)
*   **Language:** TypeScript
*   **UI Library:** Vue.js
*   **Testing:** Vitest and @nuxt/test-utils
*   **Icons:** lucide-vue-next

**Architecture:**
The project follows a standard Nuxt 3 application structure:
*   `app/`: Contains the core application files, including Vue components, pages, and layouts.
*   `public/`: For static assets like favicons and `robots.txt`.
*   `test/`: Contains the tests for the application.
*   `nuxt.config.ts`: The main configuration file for the Nuxt application.
*   `package.json`: Defines project metadata, dependencies, and scripts.

## Building and Running

The following commands are used to build, run, and test the FoodSmash application:

*   **Install dependencies:**
    ```bash
    npm install
    ```
*   **Run the development server:**
    ```bash
    npm run dev
    ```
*   **Build the application for production:**
    ```bash
    npm run build
    ```
*   **Run tests:**
    ```bash
    npm run test
    ```

## Development Conventions

*   **Coding Style:** The project uses TypeScript and follows standard Vue/Nuxt coding conventions.
*   **Testing:** Unit and component tests are written using `vitest` and `@nuxt/test-utils`. Test files are located in the `test/` directory and typically follow the naming convention `[component-name].test.ts`.
*   **Components:** The application is built using a component-based architecture. Reusable components should be placed in the `app/components/` directory (which doesn't exist yet). Pages are located in `app/pages/`.
*   **Styling:** A global stylesheet is located at `app/assets/css/main.css`.
