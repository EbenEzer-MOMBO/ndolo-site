# ndolo-site

Site commercial de Ndolo (Accueil, Formules, Sécurité), en Next.js 16 / React 19, sur la même base que `ndolo-admin`.

## Lancer

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # toutes les pages sont statiques
```

## Origine des écrans

Les pages reprennent à l'identique les maquettes « Ndolo — Site commercial » (canvas Claude Design, design system Ndolo v2) :

- `app/site.css` : la feuille de style des maquettes, telle quelle (classes `.btn`, `.card`, `.h-xl`, animations…).
- `app/page.tsx`, `app/formules/page.tsx`, `app/securite/page.tsx` : le balisage des maquettes converti en JSX, styles inline conservés.
- `components/Icon.tsx` : les icônes Phosphor des maquettes.
- `components/SwipeStack.tsx`, `components/Pricing.tsx`, `components/SiteMotion.tsx`, `components/SiteHeader.tsx` : les parties interactives (pile de cartes, choix de la durée, parallaxe et apparitions au scroll, menu mobile).

## Responsive

Le responsive est piloté par une container query (`@container nd (max-width: 900px)`) sur `.nd-root`, comme dans les maquettes : en dessous de 900 px, grilles empilées, menu burger, barre « Télécharger Ndolo » collée en bas. Les artboards mobiles des maquettes (390 px) sont ces mêmes pages à cette largeur.

## Placeholders encore à remplir

Repris tels quels des maquettes : `[E-MAIL SUPPORT]`, `[QR CODE]`, et les liens `href="#"` (réseaux sociaux, stores, pages légales).
