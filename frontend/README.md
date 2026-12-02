# Hard Hat Checker frontend

The Next.js site provides English and French general PPE guidance. Its
equipment data is in `data/guide.json`; it is based on the original project
brief, not independently verified regulatory guidance. The CCQ selector points
visitors to organizations to consult and does not claim that the checklist is
CCQ-specific.

## Development

Use Node.js 24 LTS and run:

```bash
npm ci
npm run dev
```

Visit `http://localhost:3000/en` or `http://localhost:3000/fr`. Run `npm test`
and `npm run build` before submitting changes.

## Products and operations

`data/products.json` contains manually supplied ASIN candidates grouped by
trade and equipment category. The identifiers and certification claims in the
source directory have not been independently verified against Amazon.ca or
manufacturers. Do not treat inclusion as evidence of certification. Do not add
Amazon prices or product content to Git. Product listings are not
implemented or enabled: Amazon.ca Creators API access, permitted ranking
fields, and the 12-hour cache's deletion and retention guarantees still need
verification. Do not configure production credentials or deploy cached Amazon
content until those gates are resolved.

The monthly source-ingestion job, scheduled cleanup and automatic VPS
deployment are not implemented. CI checks the frontend on pull requests and
pushes to `main` but does not deploy. See the repository README for the
remaining deployment considerations.
