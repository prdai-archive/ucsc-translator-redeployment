# Sinhala Unicode Converter

An independent redeployment of the University of Colombo School of Computing
Real Time Unicode Converter. The original service is currently offline, so this
copy keeps the converter available at
[sinhala-unicode-converter.prdai.dev](https://sinhala-unicode-converter.prdai.dev).

It converts text typed in the legacy Kaputa Dot Com font encoding into Unicode
Sinhala as you type. The 407 conversion rules are taken from the original page
and applied in the same order, and the interface reproduces the original
layout.

## Local development

```sh
npm install
npm run dev
```

`npm run build` type-checks and produces the static site in `dist/`.

## Deployment

The app is a static Preact site deployed as Cloudflare Workers static assets.
CI/CD uses Cloudflare Workers Builds, connected directly to this repository.

Workers Builds settings:

- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`
- Node version: 22.12 or newer

The custom domain is declared in `wrangler.jsonc`. To deploy manually:

```sh
npm run deploy
```

## Credits and provenance

- Original converter: Language Technology Research Laboratory, University of
  Colombo School of Computing (2011).
  [Original URL](https://ucsc.cmb.ac.lk/ltrl/services/feconverter/?maps=s_k-u.xml)
  (offline) and
  [archived copy](https://web.archive.org/web/20150208061332/http://www.ucsc.cmb.ac.lk/ltrl/services/feconverter/??maps=s_k-u.xml).
- Kaputa Dot Com font: © 2004 Kaputa.com. The bundled font comes from the
  [Kaputa Font Project](https://github.com/mooniak/kaputa-font) and is
  distributed under GPL-3.0; see `public/fonts/LICENSE.txt`.
- Only the Sinhala Kaputa to Unicode map is included in this release.
