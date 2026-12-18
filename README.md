# Coppélia Lab — website maintenance guide

This is the Jekyll source for the Coppélia Lab website. It uses GitHub Pages-compatible Liquid, Markdown and YAML, with no custom Jekyll plugins or client-side framework. The site is a single responsive page; publications are generated at build time, so all works are visible without JavaScript. JavaScript enhances the category filters and mobile navigation.

## Where to edit

| File | Purpose |
| --- | --- |
| `_data/publications.yml` | Selected publications, dates, citations, summaries, DOI links, awards and status |
| `_data/people.yml` | Lab members, roles, photos, profile links |
| `_data/news.yml` | News coverage and invited talks |
| `_data/recognition.yml` | Awards and recognition |
| `_data/home.yml` | Home headline, introduction, image and alternative text |
| `_includes/content/about.md` | Why Coppélia? narrative |
| `_includes/content/perceptions.md` | Human Perceptions of Artificial Intelligence |
| `_includes/content/communication.md` | Human–Machine Communication |
| `assets/css/style.css` | Colors, fonts, layout, portrait tone, responsive styles |
| `assets/js/site.js` | Filters, menu and research-to-publication links |
| `_layouts/default.html` | Global page shell |
| `_includes/*.html` | Reusable section templates |
| `index.html` | Section order, not the content |
| `_config.yml` | Jekyll configuration and public metadata |

### Add a publication

Open `_data/publications.yml` in a text editor or GitHub's file editor. Copy an existing entry, append it to the list and replace each value. Keep spaces (not tabs) for indentation. Quote text containing a colon, or use a folded value (`>`), and keep date strings quoted. The example below is only a **format template**, not a publication to add.

```yaml
- id: pub-unique-short-name
  type: journal
  year: 'YYYY'
  category: Journal article
  title: "Exact published title"
  citation: "Author, A. A. (YYYY). *Journal Name, volume*(issue), pages."
  sort_date: "YYYY-MM-DD"
  summary: >
    Write a concise, accessible account of the main publicly available finding.
  doi: "10.xxxx/xxxxx"
  link_label: Read article
```

- Types: `presentation`, `journal`, `proceedings`, `chapter`.
- Keep the `id` unique, starting with `pub-`. Related links in the research Markdown can point to that ID, e.g. `#pub-unique-short-name`.
- `sort_date` is an ISO-style display-order key, not a published event date. If multiple works are known only by month, use `01`, `02`, etc. as stable tie-breakers. Actual dates are shown only in the citation or year field.
- `year` can also be `Forthcoming`. Use `status: Accepted for presentation` for upcoming accepted presentations. Remove status after the event.
- `award` and `url` are optional. If an explicit URL is absent, the template automatically constructs the DOI link from `doi`. Where both exist, the URL is used (e.g. an ACM landing page).
- Write publication titles as plain text; use Markdown emphasis in the citation for the venue. Use public findings only. For unpublished or forthcoming material, describe scope rather than nonpublic results.
- Jekyll automatically orders entries newest first by `sort_date`; category tabs and counts update automatically. There is no need to edit HTML.

### Add or update a person

Copy an entry in `_data/people.yml`, change name, role, description, and image path. Place a supplied portrait in `assets/`. Use an optional `url` and `link_label` for a university or professional profile. The display uses a slightly desaturated color filter, leaving the actual image unchanged. Images should be used only with appropriate permission. The hero engraving is not filtered.

### Edit prose

The three Markdown files are normal text with blank lines between paragraphs. Use `####` for a research subtopic. Existing related-publication links use a small HTML paragraph with class `related` for consistent spacing and type. Add links in that paragraph by referring to a publication's stable ID or its DOI.

### Preview locally (before publishing)

1. Install Ruby and Bundler, using the [GitHub Pages local testing instructions](https://docs.github.com/en/pages/setting-up-a-github-pages-site-with-jekyll/testing-your-github-pages-site-locally-with-jekyll).
2. In Terminal, change into the directory containing the Gemfile.
3. Run:

```sh
bundle install
bundle exec jekyll build --strict_front_matter
bundle exec jekyll serve
```

Open the local URL Jekyll prints (normally http://127.0.0.1:4000). Stop the server with Ctrl+C. Inspect the generated `_site/index.html`. The separate standalone review HTML supplied with the archive does not require Ruby or a server. It is a review copy, not a file to maintain or upload in place of the source.

An optional manually triggered GitHub Actions workflow, **Check Jekyll build**, runs the build without deploying. It does not run on pushes or publish anything.

### Publish later, only when ready

- Extract the ZIP, keeping the files and folders at repository root. The root must contain `index.html`, `_config.yml`, `_data/`, `_includes/`, etc.
- GitHub organization repository: `coppelialab.github.io`.
- After review, configure Settings → Pages → Build and deployment → Deploy from a branch → main → / (root). See [GitHub Pages publishing source](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).
- Do not add a `.nojekyll` file; it would prevent GitHub Pages from processing this Jekyll source.
- If Pages is already enabled, pushing to its publishing branch can publish immediately. Keep it disabled until approval. A public repository itself is visible even if Pages is disabled.
- No domain has been purchased, and no CNAME is included. Configure a custom domain only after purchasing and verifying it separately.

### Validation status

The review HTML is a standalone rendering of the same public data and Markdown content. Browser checks covered the desktop layout, narrow layouts at 320, 390, 768, 820 and 1024 px, mobile navigation, all five publication filters, research links, local assets, and the 22 summaries. The original engraving was copied byte-for-byte. The source uses standard GitHub Pages-supported syntax, but the actual Jekyll runtime was unavailable in the editing environment; run the build command above or the manual check workflow before deployment.

Do not commit manuscripts, peer-review correspondence, CVs, datasets, student records, credentials or nonpublic research materials to this repository.


## Search visibility (SEO and GEO)

The site title, description, canonical URL, social sharing metadata and Schema.org JSON-LD are generated at build time. The public HTML is server-generated by Jekyll and is readable without JavaScript.

- `_includes/seo.html`: canonical, metadata and Open Graph / social sharing tags.
- `_includes/structured-data.html`: ResearchOrganization, WebSite, WebPage, people and published scholarly works. The information comes from the same public YAML as the visible site.
- `robots.txt`: permits search crawling, including OAI-SearchBot. No separate model-training crawler policy has been set; review crawler settings before publication if desired.
- `sitemap.xml`: includes the real homepage URL only. Section anchors are not separate pages.
- `_config.yml`: set `url` to the final HTTPS hostname (currently the GitHub Pages hostname) when a custom domain is actually configured. The metadata, sitemap and robots reference update automatically.

For publication entries, optionally add an `authors` array containing names as listed in the citation (e.g. `authors: ["Lee, S. A.", "Liang, Y."]`). Maintain it alongside the citation when authors change. Conference presentations and forthcoming chapters remain visible in the page but are not identified as published ScholarlyArticle/Chapter entities in JSON-LD. Sort keys are not used as exact publication dates.

Before indexing:
1. Run the manual Jekyll check workflow or `bundle exec jekyll build --strict_front_matter` locally.
2. Validate the generated homepage's JSON-LD with the Schema.org validator and inspect the actual canonical, robots and sitemap URLs.
3. After approved publication, verify the final domain in Google Search Console and Bing Webmaster Tools and submit its sitemap. Check the public site remains accessible to search crawlers.
4. Search engine and AI answer inclusion is not guaranteed. The lab's original summaries, stable links and accessible HTML are more important than keyword repetition.

The standalone review HTML is for local inspection only and is marked noindex. The Jekyll deployment source is indexable after you publish it.
