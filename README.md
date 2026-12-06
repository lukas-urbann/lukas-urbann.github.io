# Lukáš Website
This is my website that I use as a portfolio. I designed it from scratch and I am very proud of myself I must admit. Or at least I was 'till I used Claude to rewrite it for SSGs and now I'm not so proud anymore.

### Used packages
1. Tailwind CSS
2. Font Awesome
3. Eleventy

### Used images
Are either mine or free images downloaded from https://unsplash.com/
## Writing an article
Articles live in `src/articles/`, one Markdown file per post. They show up on `/articles/` (and `/cz/articles/`), newest first.

1. Create `src/articles/YYYY-MM-DD-some-name.md`, e.g. `2027-01-14-my-first-jam.md`.
   The date at the start is the publish date, the rest becomes the address: `/articles/my-first-jam/`.
2. Start the file with this header, then write the text in Markdown below it:

```markdown
---
title: My first game jam
description: One or two sentences shown on the articles page and in link previews.
lang: en        # en or cz - the language the post is written in (default en)
draft: true     # optional: only visible while running "npm run dev", remove it to publish
---

Text of the article. ## Headings, **bold**, [links](https://...), lists, > quotes and ```code blocks``` all work.
```

3. Run `npm run dev` to see it at http://localhost:8080/articles/ while you write, then commit and push.

Images for articles go in `page/img/articles/` and are used as `![what's in it](/page/img/articles/picture.webp)`.
Optional `image: /page/img/articles/picture.webp` in the header sets the picture for link previews.
