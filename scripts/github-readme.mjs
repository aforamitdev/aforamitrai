// Generates a GitHub profile README that looks like the website.
// GitHub can't run the site's CSS, but it renders SVG images (with embedded
// fonts and animations), so each section is drawn as a dark SVG card.
//
// Usage: node scripts/github-readme.mjs <out-dir>
//   writes <out-dir>/README.md and <out-dir>/assets/*.svg
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join, extname, dirname } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const { site, skills, about, projects, experience, education } = await import(join(root, 'src/data/site.ts'));

const out = process.argv[2];
if (!out) throw new Error('usage: node scripts/github-readme.mjs <out-dir>');
mkdirSync(join(out, 'assets'), { recursive: true });

// ---------- helpers ----------
const RAW = `https://raw.githubusercontent.com/${site.github.split('/').pop()}/${site.github.split('/').pop()}/main`;
const C = { bg: '#0a0a0a', text: '#e4e4e7', muted: '#8b8b93', faint: '#26262a', pill: '#1c1c1f' };
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const b64 = (path) => readFileSync(path).toString('base64');
const font = (file) => b64(join(root, 'node_modules', file));
const INTER = font('@fontsource-variable/inter/files/inter-latin-wght-normal.woff2');
const CAVEAT = font('@fontsource/caveat/files/caveat-latin-500-normal.woff2');

const fontCss = (hand = false) => `
  @font-face { font-family: 'I'; src: url(data:font/woff2;base64,${INTER}) format('woff2'); font-weight: 100 900; }
  ${hand ? `@font-face { font-family: 'H'; src: url(data:font/woff2;base64,${CAVEAT}) format('woff2'); }` : ''}
  text { font-family: 'I', Inter, -apple-system, 'Segoe UI', Helvetica, Arial, sans-serif; }
  .h { font-family: 'H', 'Bradley Hand', cursive; }
  @media (prefers-reduced-motion: reduce) { * { animation: none !important; } }`;

const svg = (w, h, body, { hand = false, css = '' } = {}) =>
  `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
<style>${fontCss(hand)}${css}</style>
<rect width="${w}" height="${h}" rx="16" fill="${C.bg}"/>
${body}
</svg>`;

// naive word wrap by character budget (Inter averages ~0.53em per char)
const wrap = (text, maxChars) => {
  const lines = [];
  let line = '';
  for (const word of String(text).split(/\s+/)) {
    if ((line + ' ' + word).trim().length > maxChars) {
      lines.push(line);
      line = word;
    } else line = (line + ' ' + word).trim();
  }
  if (line) lines.push(line);
  return lines;
};

const imageData = (path) => {
  const file = [join(root, 'src/assets', path), join(root, 'public', path)].find(existsSync);
  const ext = extname(file).toLowerCase();
  if (ext === '.svg') return `data:image/svg+xml;base64,${b64(file)}`;
  if (ext === '.png' && /projects/.test(path)) {
    // shrink screenshots to keep the SVG light
    const tmp = join(tmpdir(), `ghreadme-${path.replace(/\W/g, '_')}.jpg`);
    execFileSync('sips', ['-s', 'format', 'jpeg', '-s', 'formatOptions', '72', '-Z', '900', file, '--out', tmp], { stdio: 'ignore' });
    return `data:image/jpeg;base64,${b64(tmp)}`;
  }
  return `data:image/${ext.slice(1)};base64,${b64(file)}`;
};

const write = (name, content) => writeFileSync(join(out, 'assets', name), content);
const W = 840;

// ---------- header ----------
{
  const chips = [];
  let x = 40,
    y = 236;
  for (const s of skills) {
    const w = Math.round(s.length * 6.6 + 22);
    if (x + w > W - 40) {
      x = 40;
      y += 32;
    }
    chips.push(
      `<rect x="${x}" y="${y}" width="${w}" height="24" rx="12" fill="none" stroke="${C.faint}"/>` +
        `<text x="${x + w / 2}" y="${y + 16}" font-size="12" fill="${C.muted}" text-anchor="middle">${esc(s)}</text>`,
    );
    x += w + 6;
  }
  const h = y + 24 + 40;
  const intro = site.intro.split('\n');
  const body = `
  <text class="h" x="40" y="74" font-size="46" fill="${C.text}" transform="rotate(-4 80 60)">${esc(site.handle)}</text>
  ${
    site.openToWork
      ? `<g transform="translate(${W - 172} 38)">
    <rect width="132" height="32" rx="16" fill="${C.pill}" stroke="${C.faint}"/>
    <circle class="ping" cx="20" cy="16" r="4" fill="#22c55e"/>
    <circle cx="20" cy="16" r="3.5" fill="#22c55e"/>
    <text x="34" y="20.5" font-size="13" fill="${C.text}">Open to work</text>
  </g>`
      : ''
  }
  <text x="40" y="148" font-size="16" font-weight="500" fill="${C.text}">${esc(site.heading)}</text>
  ${intro.map((l, i) => `<text x="40" y="${176 + i * 24}" font-size="15" fill="${C.muted}">${esc(l)}</text>`).join('\n  ')}
  ${chips.join('\n  ')}`;
  write(
    'header.svg',
    svg(W, h, body, {
      hand: true,
      css: `.ping { transform-origin: 20px 16px; transform-box: fill-box; animation: ping 2s infinite; }
      @keyframes ping { 0% { opacity: .7; transform: scale(1); } 70%,100% { opacity: 0; transform: scale(2.6); } }`,
    }),
  );
}

// ---------- section title ----------
const title = (text, right) =>
  svg(W, 56, `<text x="40" y="36" font-size="16" font-weight="500" fill="${C.text}">${esc(text)}</text>` +
    (right ? `<text x="${W - 40}" y="36" font-size="14" fill="${C.muted}" text-anchor="end">${esc(right)}</text>` : ''));
write('title-work.svg', title("Things I've built", 'Selected work'));

// ---------- project cards ----------
const cards = projects.map((p, i) => {
  const cw = 410,
    tw = cw - 24,
    th = Math.round((tw * 3) / 4);
  const desc = wrap(p.description, 52).slice(0, 2);
  const ch = 12 + th + 34 + desc.length * 19 + 16;
  const isShot = p.image && !p.image.endsWith('.svg');
  const img = p.image
    ? `<image x="12" y="12" width="${tw}" height="${th}" preserveAspectRatio="${isShot ? 'xMinYMin' : 'xMidYMid'} slice" clip-path="url(#c)" xlink:href="${imageData(p.image)}"/>`
    : `<rect x="12" y="12" width="${tw}" height="${th}" rx="12" fill="${p.colors?.[0] ?? '#333'}"/>`;
  const body = `
  <defs><clipPath id="c"><rect x="12" y="12" width="${tw}" height="${th}" rx="12"/></clipPath></defs>
  <rect x="12" y="12" width="${tw}" height="${th}" rx="12" fill="#141414"/>
  ${img}
  <rect x="12.5" y="12.5" width="${tw - 1}" height="${th - 1}" rx="12" fill="none" stroke="${C.faint}"/>
  <text x="14" y="${th + 40}" font-size="15" fill="${C.text}">${esc(p.title)}</text>
  <text x="${cw - 14}" y="${th + 40}" font-size="13" fill="${C.muted}" text-anchor="end">${esc(p.year)}</text>
  ${desc.map((l, j) => `<text x="14" y="${th + 62 + j * 19}" font-size="13" fill="${C.muted}">${esc(l)}</text>`).join('\n  ')}`;
  const name = `project-${i + 1}.svg`;
  write(name, svg(cw, ch, body));
  return { name, p };
});

// ---------- experience ----------
{
  let y = 64;
  const rows = [];
  experience.forEach((job, i) => {
    const logo = job.logo
      ? `<rect x="40" y="${y}" width="34" height="34" rx="8" fill="#fff"/><image x="43" y="${y + 3}" width="28" height="28" preserveAspectRatio="xMidYMid meet" xlink:href="${imageData(job.logo)}"/>`
      : `<rect x="40" y="${y}" width="34" height="34" rx="8" fill="${C.pill}" stroke="${C.faint}"/><text x="57" y="${y + 22}" font-size="14" font-weight="600" fill="${C.text}" text-anchor="middle">${esc(job.company[0])}</text>`;
    rows.push(`${logo}
    <text x="88" y="${y + 14}" font-size="15" fill="${C.text}">${esc(job.company)}</text>
    <text x="88" y="${y + 32}" font-size="13" fill="${C.muted}">${esc(job.title)}</text>
    <text x="${W - 40}" y="${y + 22}" font-size="13" fill="${C.muted}" text-anchor="end">${esc(job.period)}</text>`);
    y += 50;
    if (i === 0 && job.summary.length) {
      for (const para of job.summary) {
        for (const l of wrap(para, 98)) {
          rows.push(`<text x="88" y="${y + 4}" font-size="13" fill="${C.muted}">${esc(l)}</text>`);
          y += 20;
        }
        y += 8;
      }
      y += 8;
    }
  });
  write(
    'experience.svg',
    svg(W, y + 16, `<text x="40" y="38" font-size="16" font-weight="500" fill="${C.text}">Experience</text>\n  ${rows.join('\n  ')}`),
  );
}

// ---------- about + education ----------
{
  let y = 70;
  const rows = [];
  for (const para of about) {
    for (const l of wrap(para, 100)) {
      rows.push(`<text x="40" y="${y}" font-size="14" fill="${C.muted}">${esc(l)}</text>`);
      y += 23;
    }
    y += 12;
  }
  y += 30;
  rows.push(`<text x="40" y="${y}" font-size="16" font-weight="500" fill="${C.text}">Education</text>`);
  y += 26;
  for (const e of education) {
    rows.push(`<rect x="40" y="${y}" width="34" height="34" rx="8" fill="${C.pill}" stroke="${C.faint}"/>
    <text x="57" y="${y + 22}" font-size="14" font-weight="600" fill="${C.text}" text-anchor="middle">${esc(e.school[0])}</text>
    <text x="88" y="${y + 14}" font-size="15" fill="${C.text}">${esc(e.school)}</text>
    <text x="88" y="${y + 32}" font-size="13" fill="${C.muted}">${esc(e.degree)}</text>
    <text x="${W - 40}" y="${y + 22}" font-size="13" fill="${C.muted}" text-anchor="end">${esc(e.period)}</text>`);
    y += 50;
  }
  write(
    'about.svg',
    svg(W, y + 16, `<text x="40" y="38" font-size="16" font-weight="500" fill="${C.text}">About</text>\n  ${rows.join('\n  ')}`),
  );
}

// ---------- footer: contact + sparkles ----------
{
  let seed = 7;
  const rand = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
  const H = 330;
  const stars = Array.from({ length: 70 }, () => {
    const t = Math.pow(rand(), 0.6);
    const x = rand() * W,
      y = H - 20 - (1 - t) * 120;
    const size = 5 + rand() * 10 * t;
    const ch = rand() > 0.7 ? '✦' : rand() > 0.5 ? '✧' : '·';
    return `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" font-size="${size.toFixed(1)}" fill="${C.text}" class="tw" style="animation-delay:${(rand() * 4).toFixed(2)}s;animation-duration:${(2.5 + rand() * 3).toFixed(2)}s">${ch}</text>`;
  });
  const body = `
  <text x="40" y="52" font-size="16" font-weight="500" fill="${C.text}">What should we build next?</text>
  <text x="40" y="78" font-size="15" fill="${C.muted}">Have an idea or a role in mind? I'd love to hear about it.</text>
  <defs><clipPath id="w"><rect x="30" y="90" width="0" height="70"><animate attributeName="width" from="0" to="240" dur="1.6s" begin="0.4s" fill="freeze"/></rect></clipPath></defs>
  <g clip-path="url(#w)"><text class="h" x="40" y="140" font-size="40" fill="${C.text}" transform="rotate(-3 100 128)">say hello!</text></g>
  <defs><linearGradient id="fade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="0.6" stop-color="#fff"/></linearGradient>
  <mask id="m"><rect x="0" y="170" width="${W}" height="${H - 170}" fill="url(#fade)"/></mask></defs>
  <g mask="url(#m)">${stars.join('')}</g>
  <text x="${W / 2}" y="${H - 24}" font-size="12" fill="${C.muted}" text-anchor="middle">© ${new Date().getFullYear()} ${esc(site.name)}</text>`;
  write(
    'footer.svg',
    svg(W, H, body, {
      hand: true,
      css: `.tw { opacity: .25; animation: tw ease-in-out infinite alternate; }
      @keyframes tw { to { opacity: .85; } }`,
    }),
  );
}

// ---------- README ----------
const img = (name, alt, width) => `<img src="${RAW}/assets/${name}" alt="${esc(alt)}"${width ? ` width="${width}"` : ''}>`;
const pairs = [];
for (let i = 0; i < cards.length; i += 2) pairs.push(cards.slice(i, i + 2));

const links = [
  site.website && `<a href="${site.website}">${site.website.replace(/^https?:\/\//, '')}</a>`,
  site.linkedin && `<a href="${site.linkedin}">LinkedIn</a>`,
  site.x && `<a href="${site.x}">X</a>`,
  `<a href="https://raicomputer.com">Rai Computer</a>`,
  site.email && !site.email.includes('example.com') && `<a href="mailto:${site.email}">Email</a>`,
].filter(Boolean);

const readme = `<!-- Generated by scripts/github-readme.mjs in the portfolio repo. Edit src/data/site.ts there and re-run. -->
<p align="center">${(() => {
  const tag = img('header.svg', `${site.name} — ${site.heading}. ${site.intro.replace('\n', ' ')}`);
  return site.website ? `<a href="${site.website}">${tag}</a>` : tag;
})()}</p>

<p align="center">${img('title-work.svg', "Things I've built")}</p>

${pairs
  .map(
    (pair) =>
      `<p align="center">\n${pair
        .map(({ name, p }) => {
          const tag = img(name, `${p.title} — ${p.description}`, '49%');
          return p.link ? `  <a href="${p.link}">${tag}</a>` : `  ${tag}`;
        })
        .join('\n')}\n</p>`,
  )
  .join('\n\n')}

<p align="center">${img('experience.svg', 'Experience: ' + experience.map((j) => `${j.title} at ${j.company} (${j.period})`).join('; '))}</p>

<p align="center">${img('about.svg', 'About: ' + about.join(' '))}</p>

<p align="center">${img('footer.svg', 'What should we build next? Say hello!')}</p>

<p align="center">${links.join(' · ')}</p>
`;
writeFileSync(join(out, 'README.md'), readme);
console.log('wrote', out);
