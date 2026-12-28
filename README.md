# Anderson Cahet — personal website

Personal CV, test architecture portfolio and engineering journal. Built with GitHub Pages' native Jekyll support, custom CSS, and Markdown posts.

## Structure

- `index.html` — homepage
- `cv.html` and `_data/cv.yml` — CV and employment data
- `architecture.html` — engineering case studies
- `projects.html` — open-source and project portfolio
- `blog/index.html` and `_posts/` — journal
- `_layouts/` and `assets/` — shared layout, theme and styles

To publish: in **Settings → Pages**, choose **Deploy from a branch**, select `main` and `/ (root)`, and save. The site should be available at https://acahet.github.io/.

To add an article, create a file under `_posts/` named `YYYY-MM-DD-slug.md`, with front matter containing `layout: post`, `section: blog`, `title`, `description`, `series`, `part` and `date`. Write the article body in Markdown. Review workplace-related details before committing; the repository and site are public.

For local preview with Ruby/Bundler, run `bundle install` and `bundle exec jekyll serve`.

## Languages

The site is in English (default, at the root), Italian (`/it/`) and Brazilian Portuguese (`/pt-br/`). No plugin is used. `lang` and the permalink of posts come from the `defaults` in `_config.yml`, so translated files do not repeat them.

- Shared UI text (menus, footer, labels, month names) lives in `_data/i18n.yml`, with one block per language: `en`, `it`, `pt-BR`.
- Translated pages live in `it/` and `pt-br/` with the same file names and slugs as the English ones. Give each page its own `permalink` (for example `/it/projects/`).
- The CV and the journal index are built by `_includes/cv.html` and `_includes/journal.html`. Facts (employers, roles, dates, education) are only in `_data/cv.yml`. Translated skills and bullet points are in `_data/cv_translations/it.yml` and `pt-BR.yml`, matched by the `id` of each job or project.
- Translated posts go in `it/_posts/` and `pt-br/_posts/`, with the same file name as the English post. Do not add `lang` or `permalink`: the post is then available at `/it/blog/<slug>/`.
- To add a page: create the English page, then a copy in `it/` and `pt-br/` with the translated text and its own `permalink`. The language switcher, `hreflang` and canonical links are generated from the URL, so the three versions must share the same slug.
- English words kept in translated text are wrapped as `<span lang="en">fixture</span>` so screen readers pronounce them correctly. Code gets `lang="en"` automatically in translated posts.
