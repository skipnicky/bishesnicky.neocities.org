const fs = require("node:fs");
const path = require("node:path");

// Build a folder-keyed map so each collection page can request its own thumbnails.
module.exports = function () {
  const photosDirectory = path.join(__dirname, "..", "photos");

  return fs.readdirSync(photosDirectory, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .sort((first, second) => first.name.localeCompare(second.name))
    .reduce((galleries, folder) => {
      const folderPath = path.join(photosDirectory, folder.name);
      galleries[folder.name] = fs.readdirSync(folderPath, { withFileTypes: true })
        // Only files using the thumbnail naming convention become gallery entries.
        .filter((file) => file.isFile() && file.name.endsWith("thumb.jpg"))
        .sort((first, second) => first.name.localeCompare(second.name))
        .map((file) => {
          // Remove "thumb.jpg" to derive the matching individual page name.
          const photoName = file.name.slice(0, -"thumb.jpg".length);

          return {
            url: `/photos/${folder.name}/${photoName}.html`,
            image: `/photos/${folder.name}/${file.name}`,
            alt: `${folder.name} photo ${photoName}`,
          };
        });

      return galleries;
    }, {});
};
