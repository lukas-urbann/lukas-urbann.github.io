const fs = require("fs");
const crypto = require("crypto");
const path = require("path");
const yaml = require("js-yaml");

// Values computed at build time, usable as {age} / {year} in texts and as {{ build.age }} / {{ build.year }} in templates.
function buildValues() {
    const site = yaml.load(fs.readFileSync("src/_data/site.yaml", "utf8"));
    const now = new Date();
    const birth = new Date(site.birthDate);
    const hadBirthday = now.getMonth() > birth.getMonth()
        || (now.getMonth() === birth.getMonth() && now.getDate() >= birth.getDate());
    return {
        year: now.getFullYear(),
        age: now.getFullYear() - birth.getFullYear() - (hadBirthday ? 0 : 1),
    };
}

module.exports = function (eleventyConfig) {
    const build = buildValues();
    eleventyConfig.addGlobalData("build", build);

    // Data files in src/_data can be written in YAML.
    eleventyConfig.addDataExtension("yaml", (contents) => yaml.load(contents));

    // Texts in the YAML files may contain HTML (<br>, links, colored spans), so don't escape them.
    eleventyConfig.setNunjucksEnvironmentOptions({ autoescape: false });

    // Static assets (images, fonts, CSS, scripts, PDF, PHP) are copied to the output unchanged.
    eleventyConfig.addPassthroughCopy({ page: "page" });

    // Tailwind writes straight into _site; reload the browser when it does.
    eleventyConfig.setServerOptions({ watch: ["_site/page/css/tailwind.css"] });

    // {{ strings.nav.intro | t(lang) }} -> text in the page's language, with {age}/{year} filled in.
    eleventyConfig.addFilter("t", (entry, lang) => {
        const code = typeof lang === "string" ? lang : lang.code;
        if (!entry || entry[code] === undefined) {
            throw new Error(`Missing "${code}" translation: ${JSON.stringify(entry)}`);
        }
        return String(entry[code]).replace(/\{(age|year)\}/g, (_, key) => build[key]);
    });

    // {{ "/page/css/addition.css" | bust }} -> /page/css/addition.css?v=1a2b3c4d
    // The version is a hash of the file's content, so browsers re-download a CSS/JS/image file exactly when it changed
    // (and keep their cached copy otherwise). Source files in page/ are read first; generated ones (tailwind.css, language.js)
    // come from _site/. Anything that can't be found yet gets the time of this build, which is always a fresh URL.
    // While running "npm run dev" the URLs are left plain, so the dev server's live reload isn't fighting a stale ?v=.
    const buildStamp = Date.now().toString(36);
    const devServer = process.env.ELEVENTY_RUN_MODE === "serve";
    eleventyConfig.addFilter("bust", (url) => {
        if (devServer) return url;
        const relative = String(url).replace(/^\//, "");
        for (const file of [relative, path.join("_site", relative)]) {
            if (fs.existsSync(file) && fs.statSync(file).isFile()) {
                return `${url}?v=${crypto.createHash("md5").update(fs.readFileSync(file)).digest("hex").slice(0, 8)}`;
            }
        }
        return `${url}?v=${buildStamp}`;
    });

    // ---------- Articles (src/articles/*.md) ----------
    // Drafts (draft: true) are shown while you run "npm run dev", but never in the real build.
    const showDrafts = process.env.ELEVENTY_RUN_MODE === "serve";
    eleventyConfig.addGlobalData("showDrafts", showDrafts);

    // Newest first.
    eleventyConfig.addCollection("articles", (api) =>
        api.getFilteredByGlob("src/articles/*.md")
            .filter((post) => showDrafts || !post.data.draft)
            .sort((a, b) => b.date - a.date));

    // 2026-12-05 (terminal style, same in both languages).
    eleventyConfig.addFilter("isoDate", (date) => new Date(date).toISOString().slice(0, 10));

    // Rough reading time in minutes (~200 words per minute), at least 1.
    eleventyConfig.addFilter("readingTime", (html) => {
        const words = String(html).replace(/<[^>]*>/g, " ").split(/\s+/).filter(Boolean).length;
        return Math.max(1, Math.round(words / 200));
    });

    // Language entry from site.yaml by its code ("en" / "cz").
    eleventyConfig.addFilter("language", (code, languages) => languages.find((l) => l.code === code) || languages[0]);

    return {
        dir: { input: "src", output: "_site" },
        htmlTemplateEngine: "njk",
        // Articles are plain Markdown: {{ }} inside a post (e.g. in code) is shown as-is, not run as a template.
        markdownTemplateEngine: false,
    };
};
