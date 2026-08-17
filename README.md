# Family Relocation Plan — GitHub Pages Site

A static, mobile-friendly decision portal for the family move from Farmers Branch, Texas to Columbia, Tennessee.

## Files

- `index.html` — parent-facing next steps + interactive checklist
- `texas-home.html` — sell-vs-rent scenarios and tax decision screen
- `tennessee-home.html` — purchase strategy, financing scenarios and current market examples
- `finance-estate.html` — retirement/lender timing, estate planning and future family structure
- `sources.html` — sources, assumptions, privacy notes and limitations
- `assets/styles.css` — responsive styling
- `assets/app.js` — mobile navigation, checklist persistence, down-payment selector and print support
- `.nojekyll` — keeps GitHub Pages from applying Jekyll processing
- `robots.txt` — discourages search indexing

## Deploy to GitHub Pages

1. Create a GitHub repository.
2. Copy the contents of this folder to the repository root.
3. Commit and push to your default branch (usually `main`).
4. In the repository's **Settings → Pages**, select deployment from the branch/repository root (GitHub's UI wording may change).
5. Open the Pages URL GitHub provides.

There is no build step and no package manager required.

## Local preview

From this folder:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Privacy warning

This version intentionally omits the exact Texas street address and exact account/net-worth details. It also includes `noindex` directives.

**A public GitHub Pages site is still public.** `noindex` discourages search engines but is not authentication. Do not commit Social Security numbers, account numbers, tax returns, health records, passwords, IDs, or other sensitive documents.

## Data freshness

Market listings, home estimates, tax rules, mortgage rules and government processes can change. The site shows an update date and links to primary sources. Refresh the analysis before making a major transaction.
