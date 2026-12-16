# La Rebel·lió — Net Art amb Vue 3
Helena Farré Rodríguez i Jana Caball Sunyer · Grau DDTeC (UdL) · Diseño Web, Pràctica 2

Versió 2: en arribar a l'últim estat el personatge SURT literalment del marc (neix a la seva posició, salta, cau al terra i passeja per la sala; el marc queda buit). Al 2n estat ja treu mig cos fora del marc.

Galeria d'art on els personatges dels quadres es rebel·len i s'escapen dels marcs. Cada clic fa avançar el quadre (calma → desperta → enfadat → escapat); esdeveniments aleatoris mouen cartel·les i giren quadres.

## Tecnologies
Vue 3 + Vite · Vue Router (hash, 4 rutes) · Bootstrap 5 (framework CSS) · GSAP (animació) · JSON propi (`src/data/obres.json`) · sessionStorage (progrés)

## Executar en local
```
npm install
npm run dev      # http://localhost:5173
npm run build    # genera /dist
```

## Estructura
`src/data/obres.json` dades · `src/store.js` estat reactiu · `src/views/` Home, Galeria, Obra (Sala II), Final · `src/components/` Quadre, Figura (art SVG propi)

## Accessibilitat
Textos alternatius (aria-label), contrast, navegació per teclat (botons reals, focus visible, enllaç "Salta al contingut"), botó "Reduir moviment" (respecta prefers-reduced-motion), pistes amb aria-live, responsive.

## Publicació
**GitHub Pages:** crea repo, `git push` a `main`, Settings → Pages → Source: *GitHub Actions* (el workflow `.github/workflows/deploy.yml` ja hi és).
**Firebase Hosting:** `npm i -g firebase-tools && firebase login && firebase init hosting` (public = `dist`, SPA = sí, no sobreescriguis `firebase.json`) → `npm run build && firebase deploy`.

URL GitHub Pages: _(afegeix-la aquí)_ · URL Firebase: _(afegeix-la aquí)_

## Crèdits
Il·lustracions pròpies (SVG) · Tipografia Caveat (Google Fonts, OFL) · Helvetica Neue per al text.
