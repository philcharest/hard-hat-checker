# Hard Hat Checker

A Canada-first starting point for finding trade and worksite equipment. The
English and French frontend presents the five PPE categories from the initial
project brief as general information, with a reminder to verify site and
jurisdiction requirements.

## Run the frontend

```bash
cd frontend
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Run `npm test` and create
a production build with `npm run build`.

## Scope and safety

The PPE checklist is a summary of supplied project content, not an independently
verified interpretation of standards or law. Requirements can vary by
jurisdiction, hazard, employer, and worksite. Verify current requirements and
product certifications with the applicable authority and employer before
selecting or using equipment. The site does not currently list products or
provide purchasing recommendations.

## Status and deployment

The organization dropdown includes a CCQ reference, but its checklist remains
general information and has not been verified as CCQ guidance. Amazon product
lookups, the monthly ingestion and cleanup jobs, and automated OVHcloud
deployment are not yet implemented. `frontend/data/products.json` contains
unverified ASIN candidates grouped by trade and equipment category; their
inclusion does not establish product identity or certification. Amazon
advertising content and prices must not be committed.
GitHub Actions runs tests and builds but does not deploy.

Before deploying, choose and provision a VPS, configure HTTPS and a reverse
proxy, restrict access, install security updates, and establish monitoring and
backups. Before enabling Amazon data, obtain eligible API access and verify
field availability, applicable policies, and deletion/retention guarantees
for caches, backups and downtime. No live prices or affiliate commissions are
available in the current implementation.