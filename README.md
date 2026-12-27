# Morrow: A design studio website in five pages, built from liquid bento tiles

[![Morrow demo: Studio](media/morrow.jpg)](https://motionmart.store/p/morrow/morrow-home)

A complete five-page website for a design and build studio, where every grid is one liquid shape: rounded tiles joined by concave necks that stretch toward the tile under the pointer. The studio page opens on a pinwheel bento whose tiles grow on springs while their neighbours give way, with a live topographic artwork, real portraits of the team and the selected work cycling over real project photos; then the work and how the studio works. The work index filters by discipline and reflows the liquid grid with FLIP. A full case study sets its facts and results in liquid tiles whose figures count up, between real photos and a client quote. Services lists four disciplines and three ways to work together with their rates, and the contact page is a brief form made of liquid tiles with budget and timeline chips and its own success state, beside the two studios. Every page has the same nav and footer and the links move between pages. Light and dark, phones to wide screens, keyboard ready, reduced motion, zero dependencies.

Live demos of every component, with a colour picker: **[motionmart.store/p/morrow](https://motionmart.store/p/morrow)**

Comes in React, Next.js, TypeScript, Vue 3, HTML/CSS/JS, Tailwind CSS, Motion. Zero dependencies. MIT licensed.

## Pages

| Page | What it does |
|---|---|
| [Studio](https://motionmart.store/p/morrow/morrow-home) | A pinwheel bento whose tiles are joined by liquid necks: hover a tile and it grows while its neighbours give way; the work tile cycles real project photos and the team tile shows real faces. |
| [Work](https://motionmart.store/p/morrow/morrow-work) | Projects on real photos in a liquid bento; filter by discipline and the grid reflows with FLIP while the necks flow into the new layout. |
| [Case study](https://motionmart.store/p/morrow/morrow-case) | Facts and results in liquid tiles whose figures count up, the story between real photos, and a client quote with her portrait. |
| [Services](https://motionmart.store/p/morrow/morrow-services) | Four disciplines and three ways to work together with their rates, each a liquid tile whose necks stretch toward the one under the pointer. |
| [Contact](https://motionmart.store/p/morrow/morrow-contact) | A brief form made of liquid tiles with budget and timeline chips and its own success state, beside the two studios on real photos. |

Each one has its own live demo on the store; click its name.

## Use it

Every component is one framework-free core file plus a thin wrapper, so all versions look and move the same.
Pick your framework folder, then the component folder, and copy its files into your project.

| Folder | Setup |
|---|---|
| `react/` React (TypeScript) | Copy both files into your components folder. No packages to install. |
| `next/` Next.js (App Router) | Put both component files in components/. The page imports it from a Server Component. |
| `vue/` Vue 3 | Copy both files into your components folder. No packages to install. |
| `html/` HTML/CSS/JS | Save both files side by side and open index.html. No build step. |
| `tailwind/` Tailwind CSS v4 | Copy the files, and import the .css file once after tailwindcss in your global CSS. |
| `motion/` Motion | Copy the files into one folder, then npm i motion. |

With the shadcn CLI:

```bash
npx shadcn@latest add https://motionmart.store/r/morrow-home.json
```

## Colour

The default accent is `#3fd6a0`. Set `--morrow-accent` (and `--morrow-ink` for text on the accent) on any parent element to recolour it:

```css
.my-app {
  --morrow-accent: #ff7a59;
}
```

## License

MIT. Use, change and share it in personal and commercial projects, including client work. Keep the copyright notice.

## More

Morrow is one of the packs on **[Motionmart](https://motionmart.store)**: animated component packs, 3D landing pages, website templates and app UI kits in React, Next.js, Vue, HTML, Tailwind and Motion.
