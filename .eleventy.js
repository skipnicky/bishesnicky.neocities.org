const htmlmin = require("html-minifier-terser");

module.exports = function (eleventyConfig) {
    eleventyConfig.setQuietMode(true);
    eleventyConfig.setUseGitIgnore(false);
    eleventyConfig.addGlobalData("permalink", "{{ page.filePathStem }}.html");
    eleventyConfig.addPassthroughCopy({ "content/assets": "." });
    eleventyConfig.addPassthroughCopy("content/photos/**/*.jpg");
    eleventyConfig.addPassthroughCopy("content/photos/**/*.png");
    eleventyConfig.addPassthroughCopy("content/photos/**/*.gif");
    eleventyConfig.setTemplateFormats(["html", "njk", "txt", "xml", "css", "js", "json"]);

    eleventyConfig.addTransform("htmlmin", async function (content) {
        if ((this.page.outputPath || "").endsWith(".html")) {
            return await htmlmin.minify(content, {
                useShortDoctype: true,
                removeComments: true,
                collapseWhitespace: true,
                minifyCSS: true,
                minifyJS: true,
            });
        }
        return content;
    });

    return {
        htmlTemplateEngine: "njk",
        dir: {
            input: "content",
            output: "public",
        },
    };
};
