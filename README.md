# Next Material UI

**Open-source admin template and component library built with Next.js 16, React 19 and Tailwind CSS 4** — a Material Design-inspired interface, hand-built components (no UI library dependency), light/dark themes and end-to-end tests with Playwright.

🔗 **Live demo:** https://next-material-ui-one.vercel.app/
📚 **Component catalog:** https://next-material-ui-one.vercel.app/components

> Note: despite the name, this project does **not** use MUI (`@mui/material`). Every component is built from scratch with Tailwind CSS, following Material Design guidelines.

## Features

- **~70 components** organized by category (see catalog below)
- **Light/dark theme** with system preference detection, persistence and cross-tab sync
- **Accessibility** checked with axe-core in the E2E suite (keyboard navigation, focus management, responsive down to 320px)
- **E2E tests** with Playwright: theme behavior, drawer interactions, accessibility and responsive layout
- **Next.js 16 App Router** with React 19, Geist fonts and Tailwind CSS 4
- **Zero UI dependencies** — runtime deps are only `next`, `react` and `react-dom`

## Component catalog

| Category | Components |
|---|---|
| Buttons | Button, ButtonGroup, Fab, IconButton, LinkButton, SegmentedButton, SplitButton, ToggleButton |
| Inputs | Input, TextField, Textarea, Select, MultiSelect, Autocomplete, Checkbox, Radio, Switch, Slider, RangeSlider, Rating, NumberInput, PasswordInput, OtpInput, SearchInput, FileUpload, ColorPicker |
| Date & time | DatePicker, DateRangePicker, DateTimePicker, TimePicker |
| Display | Avatar, Badge, Breadcrumbs, Chip, Divider, List, Tooltip, Card |
| Feedback | Alert, Banner, Snackbar, Skeleton, Backdrop, CircularProgress, LinearProgress |
| Navigation | Sidebar, MiniSidebar, PageTabs, Pagination, SortControl, NotificationBell |
| Overlays | Dialog, SimpleDialog, FullScreenDialog, BottomSheet, Sheet, Menu, Popover |
| Drawers | NavigationDrawer, ModalDrawer, PermanentDrawer, TemporaryDrawer + Drawer sections/items |
| Tables | DataTable |
| Charts | PieChart, AnswersChart, UserHoursBarChart (hand-built, no chart library) |
| Features | ChatBot, HomeHero, HomeSections |

## Getting started

```bash
git clone https://github.com/AtanaelMendes/Next-Material-UI.git
cd Next-Material-UI
npm install
npm run dev
```

Open http://localhost:3000 — the home page presents the template and `/components` is the full component catalog.

## Scripts

| Script | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Production build |
| `npm run start` | Start the production server |
| `npm run test:e2e` | Run Playwright E2E tests |
| `npm run test:e2e:ui` | Playwright UI mode |
| `npm run test:e2e:headed` | Playwright headed mode |

## Project structure

```
src/
├── app/            # Routes: / (home) and /components (catalog)
├── components/
│   ├── features/   # ChatBot, home sections, notifications
│   ├── feedback/   # Alert, Snackbar, Skeleton, progress…
│   ├── layout/     # Sidebar, MiniSidebar
│   ├── providers/  # ThemeProvider
│   └── ui/         # buttons, inputs, display, drawer, navigation, overlays, tables, charts
├── assets/
└── lib/            # http layer and utilities
tests/
├── e2e/            # Theme, drawers, accessibility specs
└── verification/   # Repository hygiene checks
```

## Tech stack

- [Next.js 16](https://nextjs.org/) · [React 19](https://react.dev/) · [Tailwind CSS 4](https://tailwindcss.com/)
- [Playwright](https://playwright.dev/) + [axe-core](https://github.com/dequelabs/axe-core) for E2E and accessibility tests
- Deployed on [Vercel](https://vercel.com/)

## License

[MIT](LICENSE) © Atanael Mendes

## Author

**Atanael Mendes** — Senior Full-Stack Developer
[GitHub](https://github.com/AtanaelMendes) · [LinkedIn](https://www.linkedin.com/in/atanael-mendes/)
