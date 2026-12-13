// Add a photo to the site: writes the WebP copies the Photo component expects and prints
// the object to paste into a page or data file.
//
//   node scripts/add-photo.mjs <image file> <name> [--banner]
//
// <name> becomes the `path` (lowercase letters, numbers and dashes, e.g. "goats-in-snow").
// --banner also makes the 1440px copy that page banners use.
// shortcut: uses the sharp copy that ships with Next.js; add sharp as a devDependency if Next ever drops it.
import sharp from 'sharp';

const [file, name, flag] = process.argv.slice(2);
if (!file || !/^[a-z0-9-]+$/i.test(name ?? '')) {
  console.error('Usage: node scripts/add-photo.mjs <image file> <name> [--banner]');
  process.exit(1);
}

const source = sharp(file, { animated: false }).rotate(); // rotate() applies the camera's orientation
const meta = await source.metadata();
const { width, height } = meta.autoOrient ?? meta; // dimensions after applying orientation
const widths = flag === '--banner' ? [480, 960, 1440] : [480, 960];
for (const w of widths) {
  await source
    .clone()
    .resize({ width: Math.min(w, width) })
    .webp({ quality: 70, effort: 6 })
    .toFile(`public/images/photos/${name}-${w}.webp`);
}
console.log(`{ path: '${name}', width: ${width}, height: ${height}, alt: 'Describe what the photo shows' }`);
