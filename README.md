# Deep Akbari’s portfolio

Run the site locally.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Run `npm run lint` and `npm run build` to verify changes.

Next.js routes live in `src/app`. Shared shadcn components live in `src/components/ui` so imports through `@/components/ui` and shadcn CLI output resolve to the same place. Global styles and Tailwind color variables live in `src/app/globals.css`. The dock’s links are configured in `src/app/components/PortfolioDock.tsx`.

The home animation is adapted from [Tokenfall by Koshish](https://github.com/Desmosy/ranch-component/tree/main/components/tokenfall) under the MIT license. The license is included alongside the component.
