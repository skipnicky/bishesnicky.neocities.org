const fs = require("node:fs");
const path = require("node:path");

// Eleventy loads files in _data as global template data. Exporting a function
// makes the gallery list get built from the files that are present at build time.
module.exports = function () {
  // This file lives in content/_data, so move up one directory to find photos.
  const photosDirectory = path.join(__dirname, "..", "photos");

  // Build an object shaped like:
  // {
  //   structures: [{ id, url, image, fullImage, alt }, ...],
  //   anotherFolder: [...]
  // }
  // The folder name is the key used by collection and detail page templates.
  return fs.readdirSync(photosDirectory, { withFileTypes: true })
    // Each immediate subfolder is a separate photo collection. Dirent objects
    // let us distinguish folders from files without checking their names.
    .filter((entry) => entry.isDirectory())
    // Keep collection ordering stable between builds.
    .sort((first, second) => first.name.localeCompare(second.name))
    // Accumulate each folder's photo entries into the galleries object.
    .reduce((galleries, folder) => {
      const folderPath = path.join(photosDirectory, folder.name);

      // Read the folder's files once to find the full-size image corresponding
      // to each thumbnail. Keeping the original filenames also preserves their
      // extension casing (for example, "photo.JPG") in generated URLs.
      const files = fs.readdirSync(folderPath, { withFileTypes: true })
        .filter((file) => file.isFile());

      // A file ending in "thumb.jpg" is treated as a gallery thumbnail. Its
      // matching full-size image and detail page use the same name without that
      // suffix, e.g. "photo-thumb.jpg" maps to "photo.jpg" and "photo.html".
      galleries[folder.name] = fs.readdirSync(folderPath, { withFileTypes: true })
        .filter((file) => file.isFile() && file.name.endsWith("thumb.jpg"))
        // Keep thumbnails in a predictable order within each collection.
        .sort((first, second) => first.name.localeCompare(second.name))
        .map((file) => {
          // Remove only the final "thumb.jpg" suffix to get the shared photo ID.
          const photoName = file.name.slice(0, -"thumb.jpg".length);

          // Match the ID against the filename stem, not its extension. The
          // case-insensitive extension check accepts .jpg/.jpeg in any casing,
          // while imageFile.name retains the exact case needed for the URL.
          const imageFile = files.find((candidate) =>
            path.parse(candidate.name).name === photoName && /\.(jpe?g)$/i.test(candidate.name)
          );

          // Fail the site build with the missing asset's expected location
          // instead of silently generating a detail page with a broken image.
          if (!imageFile) {
            throw new Error(`Missing full-size image for ${folder.name}/${photoName}`);
          }

          // Templates use these values for the clickable thumbnail, its detail
          // page, the full-size image on that page, and descriptive alt text.
          return {
            id: photoName,
            url: `/photos/${folder.name}/${photoName}.html`,
            image: `/photos/${folder.name}/${file.name}`,
            fullImage: `/photos/${folder.name}/${imageFile.name}`,
            alt: `${folder.name} photo ${photoName}`,
          };
        });

      return galleries;
    }, {});
};
