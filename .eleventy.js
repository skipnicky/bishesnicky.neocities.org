
const htmlmin = require("html-minifier-terser");


module.exports = function (eleventyConfig) {

    // make eleventy command quieter (with less detail)
    eleventyConfig.setQuietMode(true);

    // make Eleventy not use your .gitignore file to ignore files
    eleventyConfig.setUseGitIgnore(false);

    //stop default behavior of foo.html being turned into foo/index.html
    eleventyConfig.addGlobalData("permalink", "{{ page.filePathStem }}.html");

     // This will copy this folder to the output without modifying it at all
    eleventyConfig.addPassthroughCopy("content/assets");

     // This defines which files will be copied
    eleventyConfig.setTemplateFormats(["html", "njk", "txt", "js", "css", "xml", "json"]);

    return {
        // makes sure HTML files use Nunjucks
        htmlTemplateEngine: "njk",
        dir: {
            input: "content",
            output: "public",
        },
    };

    eleventyConfig.addTransform("htmlmin", function (content) {
        if ((this.page.outputPath || "").endsWith(".html")) {
            let minified = htmlmin.minify(content, {
                useShortDoctype: true,
                removeComments: true,
                collapseWhitespace: true,
                minifyCSS: true,
                minifyJS: true,
            });
            return minified;
        }
        return content;          
            
    });
};