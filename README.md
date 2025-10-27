# Annuity Shop - Admin Configuration

A Next.js application for managing annuity shop configurations with shadcn/ui components.

## Tech Stack

- **Next.js 16** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS v4** - Utility-first CSS framework
- **shadcn/ui** - Beautifully designed components built with Radix UI and Tailwind CSS

## Getting Started

### Prerequisites

- Node.js 18.17 or later
- npm or yarn

### Installation

The project is already initialized. To start development:

```bash
# Install dependencies (if needed)
npm install

# Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Project Structure

```
annuity-shop-demo/
├── app/                    # Next.js app directory
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   └── globals.css        # Global styles with Tailwind
├── components/
│   └── ui/                # shadcn/ui components
│       ├── button.tsx
│       └── card.tsx
├── lib/
│   └── utils.ts           # Utility functions (cn helper)
├── backup/                # Original HTML files
├── components.json        # shadcn/ui configuration
├── tailwind.config.ts     # Tailwind CSS configuration
├── tsconfig.json          # TypeScript configuration
└── next.config.js         # Next.js configuration
```

## shadcn/ui Components

This project is configured to use shadcn/ui components. To add more components manually, create them in the `components/ui/` directory following the shadcn/ui patterns.

### Adding Components

Components are manually created based on shadcn/ui patterns. Check the official documentation for component implementations:
- [shadcn/ui Documentation](https://ui.shadcn.com)

## Original HTML

The original HTML file has been backed up to the `backup/` directory for reference during the migration to React components.

## Next Steps

1. Convert the existing HTML annuity configuration interface to React components
2. Add more shadcn/ui components as needed (Tabs, Input, Slider, Switch, etc.)
3. Implement state management for configuration data
4. Add form validation
5. Connect to backend APIs

## License

ISC
