import sharp from 'sharp';
import { readFile, mkdir } from 'node:fs/promises';
await mkdir('public/social', { recursive: true });
const logo = await readFile('public/logo.png');
for (const [slug, title, subtitle] of [
  ['studio', 'NovaHelm Studios', 'Independent games. Unsettling stories.'],
  ['stillness-below', 'Stillness Below', 'Psychological survival horror · In development'],
  ['badbot', 'BadBot', 'An Unreal Engine 5 drone shooter project'],
]) {
  const svg = `<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg"><rect width="1200" height="630" fill="#101b18"/><rect x="56" y="56" width="1088" height="518" rx="24" fill="#192b24" stroke="#386451"/><rect x="96" y="210" width="64" height="6" fill="#6ee7b7"/><text x="96" y="318" font-family="Arial,sans-serif" font-size="70" font-weight="bold" fill="#f2f5f3">${title}</text><text x="96" y="382" font-family="Arial,sans-serif" font-size="29" fill="#b8d2c4">${subtitle}</text><text x="96" y="510" font-family="Arial,sans-serif" font-size="24" fill="#6ee7b7">novahelmstudios.com</text></svg>`;
  await sharp(Buffer.from(svg)).composite([{ input: await sharp(logo).resize({ width: 260 }).png().toBuffer(), left: 96, top: 100 }]).png().toFile(`public/social/${slug}.png`);
}
await sharp('public/bg.png').webp({ quality: 82 }).toFile('public/bg.webp');
const { width, height } = await sharp('public/stillness-below-logo.png').metadata();
console.log({ titleImage: { width, height } });
