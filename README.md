# Dev Tools

A collection of utility tools for developers, available on a fast, simple and distraction-free website.

## Motivation

Day to day, developers constantly rely on small but frequently used utilities: formatting a JSON, generating a UUID, creating placeholder text, generating random characters, and so on. These tools are usually scattered across countless websites full of ads, distractions, or unnecessary usage limits.

**Dev Tools** was born to bring all those utilities together in a single place: a lightweight, straight-to-the-point website where every tool is just one click away.

The project is designed to grow continuously: the idea is to keep adding new tools over time, turning it into a complete toolbox for daily development work.

## Tech Stack

This project is built with [Astro](https://astro.build), which makes it possible to generate a fast, lightweight static site — perfect for this kind of tool.

## Project Structure

```text
/
├── public/
├── src/
│   ├── components/
│   │   ├── home/
│   │   ├── layout/
│   │   │   └── sidebar/
│   │   ├── shared/
│   │   └── tools/
│   │       ├── json-and-data/
│   │       └── shared/
│   ├── layouts/
│   ├── pages/
│   ├── scripts/
│   │   └── tools/
│   │       └── json-and-data/
│   ├── styles/
│   └── utils/
│       └── json-and-data/
├── test/
└── package.json
```

- `public/`: static assets such as images or fonts.
- `src/components/`: Astro components grouped by their role. Tool components are grouped by category, with shared tool components in `tools/shared/`.
- `src/layouts/`: reusable page layouts.
- `src/pages/`: contains the site's pages. Each `.astro` or `.md` file is exposed as a route based on its file name.
- `src/scripts/`: client-side behavior; tool-specific scripts are grouped by category under `tools/`.
- `src/styles/`: global and application shell styles.
- `src/utils/`: shared data and utility functions; tool-specific utilities are grouped by category.
- `test/`: automated tests for the project's tools and commit message rules.

## Commands

All commands are run from the root of the project, from a terminal:

| Command             | Action                                       |
| :------------------ | :------------------------------------------- |
| `npm install`       | Installs dependencies                        |
| `npm run dev`       | Starts local dev server at `localhost:4321`  |
| `npm run build`     | Build your production site to `./dist/`      |
| `npm run preview`   | Preview your build locally, before deploying |
| `npm run astro ...` | Run CLI commands like `astro add`            |

## Quality checks and Git hooks

Run `npm install` to install the dependencies and activate Husky. Use `npm run lint`, `npm run format:check`, `npm run format`, and `npm test` to run the checks locally.

Before a commit, Husky checks ESLint and Prettier and enforces a 300-line limit for files checked by ESLint; Markdown and YAML files are excluded from that limit. Commit messages follow Conventional Commits (for example, `feat: add a tool`); standard Git merge messages are allowed. Before a push, the tests, production build, and ESLint must pass.

## License

This project is open source and licensed under the [MIT License](LICENSE). Feel free to copy, modify and use it in your own projects.
