# Vishal Mudhole

![Node.js 22](https://img.shields.io/badge/Node.js-22-43853D?logo=nodedotjs&logoColor=white)
![Next.js 16](https://img.shields.io/badge/Next.js-16-111827?logo=nextdotjs&logoColor=white)
![React 19](https://img.shields.io/badge/React-19-087EA4?logo=react&logoColor=white)
![TypeScript 5](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS-4-0F766E?logo=tailwindcss&logoColor=white)
[![Next.js CI](https://github.com/BasuGM/Vishal-Portfolio/actions/workflows/nextjs.yml/badge.svg)](https://github.com/BasuGM/Vishal-Portfolio/actions/workflows/nextjs.yml)

**Production planning, materials, and quality.** A portfolio for Vishal Mudhole, an SAP functional consultant in Bengaluru, with a background in aerospace supply planning and mechanical engineering.

[Open the live site](https://basugm.github.io/Vishal-Portfolio/)

![Homepage with the introduction, navigation, and a close photograph of an aluminium coil](docs/images/hero.jpg)

**Home.** The opening states the work, then leads into selected engagements, an illustrative production run, expertise, experience, and earlier engineering projects.

## Quick start

Use Node.js 22 or later. Python 3 serves the static export locally.

```sh
npm ci
npm run dev
```

Open [the portfolio in development](http://127.0.0.1:3000). Build and preview the production export with these commands.

```sh
npm run build
npm run serve
```

Open [the static preview](http://127.0.0.1:8080/). The build writes the site to `out/`. Serve that folder with directory indexes so the trailing-slash routes resolve. Fonts and photographs are bundled with the export.

## Screens

![Selected work, with a feature caption and two paired project photographs](docs/images/work.jpg)

**Selected work.** Optimus, Vistara, and Aequs each open a case study. The photographs are illustrative industry images, not pictures of a client site.

![Production flow explorer beside the expertise tabs](docs/images/process.jpg)

**Production flow.** Six steps walk through a fictional order for 1,000 paper cups. Playback stays off until it is started. The steps below link the idea back to related work without presenting the example as a client record.

![Earlier engineering projects listed with a one-line summary and year](docs/images/archive.jpg)

**Earlier work.** Five university projects sit in a ruled index. The full archive adds filters and a short note for each one.

![Optimus case study with its industry label, role, and photograph](docs/images/case.jpg)

**Case study.** Each engagement has context, the challenge, the contribution, the process steps that were in scope, the tools used, and what that work made possible.

![Project archive filtered as a single list, with the braille embosser expanded](docs/images/projects.jpg)

**Projects.** Filter by ERP, mechanism, structures, or automation. Opening a row shows the problem, the principle, and a small diagram where one is useful.

## Stack

| Area | Tools |
| --- | --- |
| Application | Next.js App Router, React 19, static export |
| Language and styling | TypeScript, Tailwind CSS 4 |
| Type and motion | Geist, Azeret Mono, Motion |
| Interface | Lucide icons, native dialog, print stylesheet |
| Delivery | ESLint, GitHub Actions, GitHub Pages |

## Architecture

Typed content modules feed the pages. The production build emits a static site, and GitHub Pages serves that folder under the repository path.

```mermaid
flowchart LR
  content["Content modules"] --> pages["App Router pages"]
  pages --> export["Static export"]
  export --> out["out/"]
  out --> host["GitHub Pages"]
```

A visit moves from the homepage into a case study, the project archive, or the printable résumé. Case studies link to the next engagement. The archive can also be opened on a single project.

```mermaid
flowchart TD
  home["Home"] --> studies["Selected work"]
  home --> flow["Production flow"]
  home --> archive["Earlier work"]
  studies --> case["Case study"]
  case --> next["Next study"]
  archive --> projects["Project archive"]
  home --> resume["Résumé"]
```

The production example on the homepage is a teaching sequence, not a record from a plant.

```mermaid
flowchart LR
  demand["Demand"] --> mrp["MRP"]
  mrp --> order["Production order"]
  order --> make["Manufacturing"]
  make --> inspect["Inspection"]
  inspect --> receipt["Goods receipt"]
```

## GitHub Actions and Pages

[Next.js CI](.github/workflows/nextjs.yml) runs lint, the TypeScript check, and the static build on pushes and pull requests to `main`. It builds twice: once at the site root, and once with the `/Vishal-Portfolio` path used on GitHub Pages.

[Deploy portfolio to Pages](.github/workflows/pages.yml) builds `out/` with the base path GitHub Pages reports, then deploys it through the `github-pages` environment. It runs on pushes to `main` and can also be run by hand from that branch. Set the repository’s Pages source to **Settings → Pages → Build and deployment → Source → GitHub Actions**. [GitHub Pages workflow documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)

To preview the project-site export locally, pass the same path to the build and the server.

```sh
NEXT_PUBLIC_BASE_PATH=/Vishal-Portfolio npm run build
NEXT_PUBLIC_BASE_PATH=/Vishal-Portfolio npm run serve
```

Open [the project-site preview](http://127.0.0.1:8080/Vishal-Portfolio/). For an origin-root export, omit the variable from both commands. Set `PORT` to choose a different local preview port.

```sh
npm run lint
npm run typecheck
npm run build
```
