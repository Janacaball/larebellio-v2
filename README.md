# La Rebel·lió — Net Art amb Vue 3
**Autores:** Helena Farré Rodríguez i Jana Caball Sunyer · Grau DDTeC (UdL) · Diseño Web, Pràctica 2

* **Web publicada (Firebase Hosting):** https://la-rebellio.web.app
* **Web publicada (GitHub Pages):** https://janacaball.github.io/larebellio-v2/

## Concepte i experiència
Galeria d'art digital interactiva on els personatges dels quadres es rebel·len i s'escapen dels marcs. Cada clic fa avançar l'estat de l'obra (`calma → desperta → enfadat → escapat`): al segon estat el personatge ja treu mig cos fora del marc, i en arribar a l'últim estat salta literalment fora del quadre, cau a terra i passeja lliurement per la sala deixant el marc buit. Paral·lelament, esdeveniments aleatoris alteren l'espai movent cartel·les i girant quadres.

## Tecnologies
Vue 3 + Vite · Vue Router (hash, 4 rutes) · Bootstrap 5 (framework CSS) · GSAP (animació) · JSON propi (`src/data/obres.json`) · `sessionStorage` (progrés)

## Executar en local
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # genera /dist
```

## Estructura del projecte
* `src/data/obres.json` — Dades de les obres i els seus estats.
* `src/store.js` — Estat reactiu global i persistència amb `sessionStorage`.
* `src/views/` — Vistes principals: `Home`, `Galeria`, `Obra` (Sala II) i `Final`.
* `src/components/` — Components reutilitzables: `Quadre` i `Figura` (art SVG propi).

## Accessibilitat
* Textos alternatius (`aria-label`) i pistes dinàmiques amb `aria-live`.
* Contrast cromàtic verificat i disseny *responsive* (PC i mòbil).
* Navegació completa per teclat (botons natius, focus visible i enllaç "Salta al contingut").
* Botó "Reduir moviment" que respecta la preferència del sistema `prefers-reduced-motion`.

## Publicació
* **GitHub Pages:** Desplegament automàtic des de la branca `main` mitjançant el workflow `.github/workflows/deploy.yml` (*Settings → Pages → Source: GitHub Actions*).
* **Firebase Hosting:** Compilació de la carpeta `dist` i desplegament amb `npm run build && firebase deploy`.

## Crèdits
Il·lustracions pròpies (SVG) · Tipografia Caveat (Google Fonts, OFL) · Helvetica Neue per al text.