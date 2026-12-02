# Performance Portal

Personal interview tracking portal for 2–31 December 2026. Starts with an empty database. No interview recordings, marks or personal information are included in the project.

## Run locally

```sh
python3 -m http.server 8080 --directory site
```

Open http://localhost:8080 in a regular browser. Use the same URL and browser profile each time. Do not open index.html directly: modules and persistent storage require a served origin.

## Deploy to GitHub Pages

1. Create an empty repository named `performance-portal` in your GitHub account.
2. Extract the project and run from the project root:

```sh
git init -b main
git add .
git commit -m "Initial performance portal"
git remote add origin https://github.com/YOUR_USERNAME/performance-portal.git
git push -u origin main
```

3. In the repository, go to Settings > Pages > Build and deployment > Source > GitHub Actions. Then open Actions and manually run **Validate and deploy portal** if the first push happened before enabling Pages.
4. Once the workflow succeeds, open the deployment URL shown in the workflow. Subsequent pushes to `main` run checks and deploy automatically. Pull requests run validation only.

Only `site/` is published. No runtime API, secrets or paid services are required. GitHub Pages plan eligibility and visibility apply; the deployed static frontend may be public. Do not commit interview videos, reports or backups. GitHub Actions does not store or sync interview data.

## Daily use

- Select a date in Interview records or use Add interview, then choose the date in the form.
- Enter each interview as a separate record. Attach multiple video/audio files, subject to storage quota.
- Four categories are scored 0–10. A blank is unassessed; a genuine zero is counted. A final total out of 40 requires all four categories. Partial assessments show their own denominator. Daily category charts use only available marks. The monthly complete-score average excludes partial interviews. Attendance counts distinct recorded dates, not number of videos.
- Recordings can be played (if supported by the browser), downloaded, or removed. Scores and feedback are manual; no automatic AI grading.
- Export reports-only backups frequently. Full backups include media and can be large; export original recordings separately if needed. Restore merges by interview ID. Reports-only restores retain existing attachments for matching IDs. Never upload backups to a public repository. Keep them in a private location.

## Storage guarantees and limits

IndexedDB persists records and media across reloads and ordinary website deployments at the same origin/path and browser profile. The database name is scoped to the deployment path and program, independent of application release. Localhost and the live Pages site are separate origins: export from localhost and restore on the live site if moving data. Different devices, profiles and browsers do not sync. Browser clearing, private browsing, storage eviction or changing URL may lose access. Persistent storage can be requested, but the browser may refuse. The portal does not implement authentication or a remote database; anyone using the same browser profile may see its records. Use one active editing tab to avoid overwriting concurrent edits.

## Validation

Node 22+ (no npm dependencies): `npm run check`. Unit tests cover missing, partial, full and zero scores and invalid records. Browser smoke test instructions: add two interviews to one date; add a media file; reload; edit one score; export a full backup; restore in a fresh profile; confirm results. The Actions workflow validates JavaScript and unit tests before deployment.
