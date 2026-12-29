# Folio

An independent magazine starter for Astro and [CosmoPress](https://cosmopress.org/). The sample issue, *A sense of place*, includes four features, four dispatches and four contributor profiles. It uses original fictional writing and six generated editorial images.

## Start a publication

Create a copy with **Use this template** if the repository offers it, or fork the repository. Open your copy in CosmoPress or clone it locally. Use Node.js 24 from the project root.

```sh
npm ci
npm run dev
```

Before publishing, set your name, site URL, language and contact email in [site settings](src/site.config.ts). Replace the example bylines, contributor profiles, photographs and copy. The site URL controls canonical links, social images, RSS and the sitemap. Contact opens a reader’s email app.

## Editing in CosmoPress

| Where | What to change | Files |
| --- | --- | --- |
| Appearance | Site identity, issue details, palettes, headlines, homepage limits and article options | [Site settings](src/site.config.ts) |
| Header & footer | Links, section submenu and footer | [Navigation](src/navigation.ts) |
| Posts → Stories | Long-form articles and the lead story | [Stories](src/content/stories) |
| Posts → Dispatches | Short reports with an optional location | [Dispatches](src/content/dispatches) |
| Lists → Contributors | Names, roles, locations, bios and directory order | [Contributors](src/data/contributors.json) |
| Lists → Reading | Books on the About page | [Reading list](src/data/reading-list.json) |
| Pages → Home | Editor’s letter, section headings and link labels | [Home](src/pages/index.astro) |
| Pages → About | Introduction, links and replaceable photo | [About](src/pages/about.astro) |
| Pages → Contact | Introduction and reorderable pitch guidelines | [Contact](src/pages/contact.astro) |

### Put together an issue

1. Set the edition, season and issue theme in Appearance. Update the letter in Pages → Home.
2. Create a story. Title and publication date are required. Add a description, author, category, tags and a cover. When using a cover, describe it in the alt field. A caption is optional.
3. Check **Featured** on the story you want on the cover. If several are featured, pinned entries come first, then the newest. Without a featured story, the first published story in that same order leads. The lead is excluded from the other homepage cards.
4. Check **Pinned** to promote a piece in its collection, on its category page and in its homepage section. Unpin it to restore date order. RSS, search and contributor pages stay chronological.
5. Use **Draft** until a piece is ready. Drafts have no published page and stay out of lists, search, feeds and sitemaps. Use CosmoPress scheduling for timed publication. A future date alone does not hide a post.

The issue details describe the current homepage. Changing them does not create a historical issue archive. Set either homepage count to zero to hide that group. The stories count excludes the cover. Switch off the editor’s letter independently.

### Bylines and sections

Type a contributor’s name in the post’s author field to link to their profile. Capitalization and surrounding spaces are ignored. A guest name without a matching profile still appears as text. Blank bylines fall back to the site author. Use unique names and URL slugs. If you rename someone, update their posts too. Keep an example in each editable list so the editor can copy the fields.

Both collections use the same four categories. Editors choose one per post. To change the category choices in code, update [the schema](src/content.config.ts), [archive routes](src/lib/editorial.ts), [navigation](src/navigation.ts) and affected posts together. Tags are free-form. Related articles share a category or tag. Tag links open a matching search.

### Reading and appearance

- Theme accepts `light`, `dark` or `auto` for the reader’s device preference.
- Accent accepts `oxide`, `forest`, `blue` or `ink`. Headlines accept `serif` or `sans`.
- Toggle estimated reading time (220 words per minute), drop caps, tags and related articles separately.
- Keep sample-style plain Markdown for visual editing. See [The shape of shade](src/content/stories/the-shape-of-shade.md) for a cover, caption, subheadings and pull quote.
- The shared [layout](src/layouts/BaseLayout.astro) and [prose styles](src/styles/global.css) support new pages. Both article routes render Markdown with Astro’s Content component for optional CosmoPress comments. Comments are off by default.

### Search and feeds

Only the search page needs JavaScript for live filtering. It includes the text of published posts in its static HTML and matches all typed terms, ignoring accents and case. Without JavaScript the full index remains available. The index grows with the publication. The combined feed is at `/rss.xml`.

## Deploy

```sh
npm run build
npm run preview
```

Publish `dist/` on a static host. Vercel can use the Astro preset. For Cloudflare Workers, match the Worker name in [wrangler.jsonc](wrangler.jsonc) to your project. Include the lockfile and dotfiles when sharing. No API keys are needed.

[CosmoPress theme guide](https://docs.cosmopress.org/guides/theme-development-tips/) · [MIT license](LICENSE)
