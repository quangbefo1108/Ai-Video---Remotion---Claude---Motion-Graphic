# AI Video — Remotion Motion Graphic

A production-ready [Remotion](https://remotion.dev) project for building
AI-generated motion graphics videos with **React** and **TypeScript**.

> No animations have been created yet. The project ships with a single empty
> `Blank` composition as a starting point.

## Requirements

- [Node.js](https://nodejs.org) 18 or newer
- npm (ships with Node.js)

## Getting started

Install dependencies:

```bash
npm install
```

Open the Remotion Studio to preview compositions:

```bash
npm run dev
```

## npm scripts

| Script              | Description                                                  |
| ------------------- | ------------------------------------------------------------ |
| `npm run dev`       | Start the Remotion Studio (alias: `npm run studio`).         |
| `npm run build`     | Bundle the project for production rendering.                 |
| `npm run render`    | Render a composition to a video file.                        |
| `npm run lint`      | Type-check the project with `tsc` (alias: `npm run typecheck`). |
| `npm run upgrade`   | Upgrade Remotion to the latest version.                      |

## Rendering

Render the `Blank` composition to an MP4:

```bash
npm run render -- Blank out/video.mp4
```

## Project structure

```
.
├── remotion.config.ts   # Remotion CLI / rendering configuration
├── src
│   ├── index.ts         # Entry point — registers the root
│   ├── Root.tsx         # Registers all compositions
│   └── Blank.tsx        # Empty placeholder composition
└── tsconfig.json
```

## Learn more

- [Remotion documentation](https://remotion.dev/docs)
- [Remotion fundamentals](https://remotion.dev/docs/the-fundamentals)
