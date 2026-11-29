# Nexora

Nexora is a browser-based visual analytics and report-building studio built for the Hyper Elements Template Challenge. It provides a React editor for composing business reports with headings, text, metrics, charts, tables, images, and shapes, then previewing or exporting the finished page.

## Table of Contents

- [Live Demo](#live-demo)
- [Project Preview](#project-preview)
- [Features](#features)
- [How Hyper Elements Is Used](#how-hyper-elements-is-used)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Installation and Local Setup](#installation-and-local-setup)
- [Usage Guide](#usage-guide)
- [Deployment](#deployment)
- [Future Improvements](#future-improvements)
- [Author](#author)

## Live Demo

**Open Nexora:** [https://nexora-analytics-e9ecc.web.app](https://nexora-analytics-e9ecc.web.app)

The deployed application is hosted with Firebase Hosting.

## Project Preview

### Landing Page

![Nexora landing page hero](./docs/landing-hero-section.png)

![Nexora landing page call to action](./docs/CTA-homepage.png)

### Dashboard

![Nexora dashboard hero](./docs/dashboard%20-%20hero.png)

![Nexora dashboard toolkit](./docs/dashboard%20-%20toolkit.png)

![Nexora dashboard customization features](./docs/dashboard%20-%20other%20features.png)

![Nexora dashboard call to action](./docs/dashboard%20-%20CTA.png)

### Report Studio

![Nexora report studio](./docs/product-showcase.png)

### Features Overview

![Nexora features overview](./docs/features.png)

### Demo

![Nexora Studio Demo](./docs/nexora-demo.gif)

### Demo Assets

Recorded walkthroughs and demonstrations are available in [demo.zip](./docs/demo.zip).

## Features

### Report Studio

- Add report elements by selecting items in the Elements panel.
- Drag elements to position them on an A4-style report canvas.
- Select, duplicate, delete, resize, and align elements visually.
- Adjust the canvas background from presets or a custom color picker.
- Undo and redo edits with toolbar controls or `Ctrl/Cmd + Z`, `Ctrl/Cmd + Shift + Z`, and `Ctrl/Cmd + Y`.

### Report Elements

- **Heading and text:** edit content, color, and font size.
- **Statistic cards:** configure labels and values.
- **Bar, line, and pie charts:** edit category names, values, and colors.
- **Tables:** edit headers and cells, insert or delete rows and columns, select table cells, and resize individual columns.
- **Images:** upload PNG, JPG, or WEBP files up to 2 MB and display them in the report.
- **Shapes:** use rectangles, rounded rectangles, circles, ellipses, triangles, horizontal lines, or vertical lines with fill, border, opacity, corner-radius, width, and height controls.

### Preview and Export

- Open a clean, editor-free copy of the report in a separate browser tab.
- Export through the browser print dialog, with A4 portrait print settings and options to save as PDF.
- The print and preview flows remove editor controls and selection styling before displaying the report.

### Persistence

- Report elements, report title, and canvas background are saved to browser `localStorage` under `nexora-report`.
- Changes are restored automatically when the studio is reopened in the same browser.
- No authentication, remote database, or cloud synchronization is implemented.

### Application Pages

- Responsive landing page with product presentation and feature sections.
- Dashboard-style overview describing available report elements and studio workflows.
- Studio route with separate elements, canvas, and properties panels.

## How Hyper Elements Is Used

Nexora uses **Hyper Elements** as an independent report-document layer rather than as a replacement for the interactive React editor. The browser canvas is built with React, Recharts, Tailwind CSS, and DnD Kit. Hyper Elements is where Nexora converts the editor's report model into a structured, document-oriented representation for validation and rendering.

### Report document pipeline

The implementation is in `src/components/studio/hyperElementsAdapter.tsx`. `createHyperElementsDocument(elements)` accepts the application's `ReportElement[]` model and maps each element to a Hyper Elements React element tree:

1. `Document` creates an A4 portrait document with the title **Nexora Business Report** and page margin settings.
2. `Document.Page` creates the report page and applies the document background and layout spacing.
3. The adapter switches on `element.type` and converts the matching editor element into a Hyper Elements primitive.

The supported mappings include:

- `Heading` and `Text` for headings, paragraphs, chart titles, and statistic values.
- `Column` for statistic and chart sections.
- `Table`, `TableRow`, and `TableCell` for tabular report data.
- `Image` for uploaded image sources.
- `Svg` for chart and shape drawing surfaces.
- `Rect`, `Circle`, `Ellipse`, `Polygon`, `Line`, and `Path` for bars, chart points and segments, pie slices, and shape primitives.

### Validation and rendering

The adapter also provides explicit document lifecycle helpers:

- `validateNexoraReport(elements)` builds a Hyper Elements document and passes it to the library's `validate()` API.
- `renderNexoraReport(elements)` builds the document, validates it, and calls `render(document)` only after validation succeeds.
- If validation fails, the helper returns the validation result and `rendered: null` instead of attempting to render an invalid document.
- When validation succeeds, `render()` produces the rendered output asynchronously.

### Integration boundary

This is meaningful document-layer integration: the editor state can be transformed into a well-defined Hyper Elements A4 document, checked for validity, and handed to the Hyper Elements renderer. The React canvas and export workflow are separate implementations. The Studio preview and current browser/PDF export in `src/pages/Studio.tsx` clone the live React canvas and open it in a browser tab or print dialog. They do not yet call `renderNexoraReport()` or pass Hyper Elements' rendered output to the PDF system.

This distinction is intentional and transparent: Nexora fully demonstrates report data conversion, validation, and rendering through the adapter, while the working editor preview and export remain independent of it. Integrating `renderNexoraReport()` directly into the existing preview or print workflow is a separate enhancement that can be added without changing the editor model.

## Technology Stack

| Category                | Technologies used      |
| ----------------------- | ---------------------- |
| Frontend framework      | React 19, React DOM 19 |
| Language                | TypeScript             |
| Build and development   | Vite 8                 |
| Styling                 | Tailwind CSS 4         |
| Animations              | Framer Motion          |
| Icons                   | Lucide React           |
| Routing                 | React Router DOM       |
| Drag and resize         | DnD Kit React          |
| Charts                  | Recharts               |
| Report document adapter | Hyper Elements React   |
| Deployment              | Firebase Hosting       |

`@react-pdf/renderer` is declared as a dependency, but the current source code does not import or invoke it. Current PDF output is provided through the browser print dialog rather than direct React-PDF generation.

## Project Structure

```text
nexora/
├── docs/                           # Screenshots and demo videos
├── public/                         # Public static assets
├── src/
│   ├── assets/                     # Application assets
│   ├── components/
│   │   ├── landing/                # Landing-page sections and navigation
│   │   └── studio/                 # Studio panels, canvas, and report elements
│   │       ├── DraggableReportElement.tsx
│   │       ├── ElementsPanel.tsx
│   │       ├── hyperElementsAdapter.tsx
│   │       ├── PropertiesPanel.tsx
│   │       ├── ReportCanvas.tsx
│   │       ├── reportTypes.ts
│   │       └── StudioTopbar.tsx
│   ├── pages/
│   │   ├── Home.tsx
│   │   ├── Dashboard.tsx
│   │   └── Studio.tsx
│   ├── App.tsx                     # Route configuration
│   ├── main.tsx                    # Application entry point
│   └── index.css                   # Global styles
├── firebase.json                   # Firebase Hosting configuration
├── .firebaserc                     # Firebase project mapping
├── vite.config.ts                  # Vite and Tailwind configuration
├── package.json                    # Scripts and dependencies
└── README.md
```

## Installation and Local Setup

### Prerequisites

- Node.js
- npm

No additional environment variables or secrets are required for local development.

### 1. Clone the repository

```bash
git clone https://github.com/Ankita-Gupta2004/nexora.git
cd nexora
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the development server

```bash
npm run dev
```

Open the local URL shown by Vite, normally `http://localhost:5173`.

### 4. Build for production

```bash
npm run build
```

This runs the TypeScript project build and creates the deployable Vite output in `dist/`.

### 5. Preview the production build

```bash
npm run preview
```

Vite prints a local preview URL. This command serves the built application, allowing you to verify the production output before deployment.

### 6. Optional lint check

```bash
npm run lint
```

## Usage Guide

1. Open `/dashboard` or choose the studio action from the landing page.
2. Open `/studio` to enter the report editor.
3. Add an element from the left panel. The element is created and selected automatically.
4. Select an element on the canvas to open its settings in the Properties panel.
5. Edit text and statistic values, chart labels and values, table cells, colors, typography, shape settings, dimensions, and image uploads.
6. Drag elements to move them or use the resize handles to change their dimensions.
7. Rename the report from the top bar. Changes are saved locally after a short debounce.
8. Use Undo and Redo to move through the editing history.
9. Click **Preview** to inspect the report in a clean browser tab.
10. Click **Export**, then use the browser print dialog to print or choose **Save as PDF**.

Report data is stored in local browser storage. Clearing site data for the Nexora origin removes the saved report.

## Deployment

Nexora is deployed on Firebase Hosting:

**[https://nexora-analytics-e9ecc.web.app](https://nexora-analytics-e9ecc.web.app)**

The Firebase configuration publishes the `dist/` directory and rewrites all routes to `index.html`, allowing the React Router routes such as `/studio` and `/dashboard` to be served as a single-page application.

After a successful build, the deployment command used with Firebase CLI is:

```bash
firebase deploy
```

Firebase CLI authentication and project access must already be configured locally. Do not commit credentials or access tokens to the repository.

## Future Improvements

Potential future work could include direct integration of the Hyper Elements adapter into the Studio preview and export workflow, stronger support for multi-page reports, and optional cloud account-based report persistence.

## Author

Created by **Ankita Gupta**.

- GitHub: [https://github.com/Ankita-Gupta2004](https://github.com/Ankita-Gupta2004)
- LinkedIn: [https://www.linkedin.com/in/ankita-gupta-44b251296/](https://www.linkedin.com/in/ankita-gupta-44b251296/)
