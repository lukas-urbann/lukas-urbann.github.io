// Settings shared by every article in this folder, so a post only needs its own front matter.
// How to write a post: see "Writing an article" in README.md.
module.exports = {
    layout: "layouts/article.njk",
    lang: "en",
    eleventyComputed: {
        // /articles/<file name>/ - drafts are only built while running "npm run dev".
        permalink: (data) => (data.draft && !data.showDrafts ? false : `/articles/${data.page.fileSlug}/`),
    },
};
