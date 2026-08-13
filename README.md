# Fashion Store Template

Reusable fashion and e-commerce landing page built with Next.js, React, and pnpm.

## Customize

Edit `app/data/store.js` to change the brand, copy, offers, products, collections,
sustainability content, social posts, and footer links. Replace matching files in
`public/` when using different imagery or icons.

Review `ASSET-LICENSES.md` before distributing the template. The included media
is demo content and must be replaced or distributed only when you have the rights.

The template includes working catalog routes at `/shop` and product routes at
`/shop/[slug]`. Add checkout, authentication, persistence, and payment services
when turning the catalog into a production store.

## Development

```bash
pnpm install
pnpm dev
```

## Production

```bash
pnpm run build
pnpm start
```
