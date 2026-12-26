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
