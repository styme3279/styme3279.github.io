# jameshindmarch.org

My personal site, built by GitHub Pages with Jekyll. Pushing to `main` publishes it.

The site is plain on purpose: one small stylesheet and no JavaScript, apart from
MathJax for rendering maths.

## Where things live

| To change...                      | Edit...                                                        |
| --------------------------------- | -------------------------------------------------------------- |
| The home page (bio)               | `index.html`                                                   |
| The Now page                      | `_pages/now.md`                                                |
| The navigation bar links          | `nav:` in `_config.yml`                                        |
| A post                            | `_posts/YYYY-MM-DD-title.md` (new files appear on `/posts/`)   |
| Substack-only posts (links out)   | `_data/substack_only.yml` (listed by date on `/posts/`)         |
| A gallery                         | `_galleries/name.md`, with its photos in a folder in `images/` |
| How anything looks                | `assets/main.scss` (the only stylesheet)                       |
| Page skeletons                    | `_layouts/` and `_includes/`                                   |

Other folders:

- `hidden/` holds unlisted pages: they are published, but nothing links to them.
- `plots/` and `pdf_files/` hold standalone files that are linked or embedded from elsewhere.
- `_drafts/` holds unfinished writing. It is not published.

## Posts

Front matter for a post:

```yaml
---
layout: post
title: "My title"
subtitle: "One line shown under the title and in the list of posts."
date: 2024-08-28 22:09:00 +0100
substack_url: https://enrichedjamsham.substack.com/p/...   # optional: adds a link to the original
---
```

Maths is written between `$$ ... $$` and rendered by MathJax: inside a sentence it
is inline, in a paragraph of its own it is displayed. Images for a post go in
`images/posts/<post-name>/`.

## Galleries

A gallery page shows every image in its `gallery_path` folder as a grid of
thumbnails, each linking to the full-size photo:

```yaml
---
layout: gallery
title: Lake District Gallery
gallery_path: /images/Climbing_photos
---
```
