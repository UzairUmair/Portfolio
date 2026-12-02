// Converts the large source PNGs into responsive WebP files. Originals stay in assets/originals.
import sharp from 'sharp';
import {mkdir, rename, access} from 'node:fs/promises';

const jobs = [
  ['sunflower', [[520, 72]]],
  ['uzair-cutout', [[1122, 84], [640, 80]]],
  ['uzair-about', [[1122, 82], [640, 78]]],
];
await mkdir('assets/originals', {recursive: true});
for (const [name, sizes] of jobs) {
  const original = 'assets/originals/' + name + '.png';
  const inPublic = 'public/images/' + name + '.png';
  await access(inPublic).then(() => rename(inPublic, original), () => {});
  for (const [width, quality] of sizes) {
    const info = await sharp(original).resize({width, withoutEnlargement: true}).webp({quality, alphaQuality: 90}).toFile('public/images/' + name + '-' + width + '.webp');
    console.log(name, width, Math.round(info.size / 1024) + 'KB');
  }
}
for (const file of process.argv.slice(2)) {
  const meta = await sharp(file).metadata();
  console.log(file, meta.width, meta.height);
}

// 640px grid thumbnails for the artwork; the viewer keeps using the full-size files.
import {readdir} from 'node:fs/promises';
for (const dir of ['public/images', 'public/images/projects']) {
  for (const name of await readdir(dir)) {
    if (!name.endsWith('.webp') || /-(640|520|1122)\.webp$/.test(name) || ['ribbon.webp', 'uzair.webp'].includes(name)) continue;
    const info = await sharp(dir + '/' + name).resize({width: 640, withoutEnlargement: true}).webp({quality: 76}).toFile(dir + '/' + name.replace('.webp', '-640.webp'));
    console.log(name, Math.round(info.size / 1024) + 'KB');
  }
}
