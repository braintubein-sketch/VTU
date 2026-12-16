# Braintube website

The braintube.site front end, built with [Astro](https://astro.build) and deployed to GitHub Pages by
`.github/workflows/deploy.yml` on every push to `main`.

```powershell
cd site
npm install
npm run dev      # http://localhost:4321
npm run build    # writes dist/
```

## Adding notes for a subject

1. Create `public/assets/notes/<SUBJECT CODE>/`, for example `public/assets/notes/BCS714D/`.
2. Put the PDFs in it, one per module, with the module number in the file name:
   `BCS714D_Module_1_Notes.pdf`, `BCS714D_Module_2_Notes.pdf`, …
   A PDF without a module number is shown as "Complete notes".
3. Commit and push. The site picks up the files, page counts and sizes automatically; module titles come
   from `src/data/syllabus.json` when the subject has a syllabus there.

## Where things live

| What | File |
| --- | --- |
| Site name, email, WhatsApp link, AdSense id | `src/config.ts` |
| Subjects for both schemes | `src/data/subjects.json` |
| Branches | `src/data/branches.json` |
| Module-wise syllabus (only verified subjects) | `src/data/syllabus.json` |
| Study guides (blog posts, Markdown) | `src/content/blog/` |
| Colours, fonts, components | `src/styles/global.css` |
| Redirects from old `/pages/*.html` links | `public/pages/` |
