# 3D Product Configurator

A modular, multi-product 3D configurator built with Next.js 15, TypeScript, Tailwind CSS, React Three Fiber, and Zustand.

## Key Features
- **Multi-Product 3D Viewport**: Switch between procedural 3D models (`Sneaker` and `Cap`) with preserved per-product customizations.
- **Real-Time Customization**: Click 3D meshes directly or use the side control panel to customize part colors, PBR materials (`matte`, `glossy`, `metallic`), and product sizes.
- **Quick Actions & Sharing**: Reset, randomize, save/load designs (`localStorage`), export PNG screenshots, compare before/after thumbnails, and share configurations via QR code.

## Architecture & Folder Structure
```text
├── app/                        # Next.js App Router entrypoints & layouts
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── configurator/           # Feature-specific 3D & configurator UI components
│   │   ├── Canvas3D.tsx        # React Three Fiber canvas + dynamic model loader
│   │   ├── SneakerModel.tsx    # Procedural 3D sneaker mesh
│   │   ├── CapModel.tsx        # Procedural 3D cap mesh
│   │   ├── ControlPanel.tsx    # Product switcher, part, color, material & size UI
│   │   ├── Controls.tsx        # Reset & randomize controls
│   │   ├── BottomToolbar.tsx   # Floating action toolbar
│   │   ├── ScreenshotButton.tsx
│   │   ├── QRCodeShare.tsx
│   │   ├── BeforeAfterSlider.tsx
│   │   └── index.ts            # Barrel exports
│   └── ui/                     # Reusable UI primitives (Button, Card, etc.)
├── hooks/
│   ├── useConfiguratorStore.ts # Multi-product Zustand store (with localStorage persist)
│   ├── useSneakerStore.ts      # Backward-compatible store alias
│   ├── useAchievements.ts
│   └── useWindowSize.ts
├── lib/
│   ├── products/               # ProductDefinition registry (sneaker.ts, cap.ts, index.ts)
│   ├── types.ts                # Shared TypeScript interfaces
│   ├── constants.ts
│   ├── achievements.ts
│   └── mockSavedDesigns.ts
└── public/thumbnails/          # Static thumbnail assets
```

## Running Locally
1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Type-check and build for production:
   ```bash
   npx tsc --noEmit
   npm run build
   ```

## License
MIT
