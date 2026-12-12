import {test} from 'node:test';
import assert from 'node:assert/strict';
import {existsSync, readFileSync, readdirSync} from 'node:fs';
import {join} from 'node:path';

const root = join(process.cwd(), 'build');
const html = route => readFileSync(join(root, route, 'index.html'), 'utf8');

test('homepage and all top-level routes are generated', () => {
  for (const route of ['', 'knowledge', 'knowledge/mathematics', 'knowledge/ai', 'knowledge/computing', 'knowledge/physical', 'research', 'projects', 'blog', 'blog/archive', 'blog/tags', 'search', 'about', 'legacy', '2024/12/12/first-blog-241212']) {
    assert.ok(existsSync(join(root, route, 'index.html')), route);
  }
  assert.match(html(''), /物理世界工程/);
  for (const domain of ['ai', 'computing', 'physical', 'mathematics']) {
    assert.ok(html('').includes(`?domain=${domain}`), domain);
  }
  for (const type of ['article', 'insight', 'code', 'demo']) {
    assert.ok(html('').includes(`?type=${type}`), type);
  }
});

test('a shared tag links to both the technical post and the interactive demo', () => {
  const tag = 'blog/tags/linear-algebra';
  for (const route of ['blog/numpy-forward-pass', 'blog/rotation']) {
    for (const index of ['', 'blog', 'blog/archive', tag]) {
      assert.ok(html(index).includes(`href="/${route}/"`), `${index} → ${route}`);
    }
    assert.ok(html(route).includes(`href="/${tag}/"`), `${route} → ${tag}`);
  }
  assert.ok(!html(tag).includes('href="/blog/linux-rocketmq/"'));
  assert.match(html('blog/rotation'), /type="range"/);
  assert.match(html('blog/numpy-forward-pass'), /<details[^>]*>.*?<summary>/s);
});

test('the text brand and one theme switch precede the blog navigation', () => {
  for (const route of ['blog', 'blog/archive', 'blog/tags', 'about']) {
    const nav = html(route).match(/<nav\b.*?<\/nav>/s)[0];
    const brand = nav.match(/<a\b[^>]*class="navbar__brand"[^>]*>.*?<\/a>/s)[0];
    assert.doesNotMatch(brand, /<(img|svg)\b/, route);
    assert.match(brand, /href="\/"/, route);
    assert.equal(nav.match(/\btheme-switch\b/g)?.length, 1, route);
    assert.ok(nav.indexOf(brand) < nav.indexOf('theme-switch'), route);
    assert.ok(nav.indexOf('theme-switch') < nav.indexOf('href="/blog/"'), route);
  }
});

test('post dates follow summaries and match the archive year, month and day', () => {
  const posts = html('blog').match(/<article\b.*?<\/article>/gs);
  const archive = html('blog/archive').match(/<main\b.*?<\/main>/s)[0].replaceAll('<!-- -->', '');
  assert.ok(posts?.length);
  let previous = '';
  for (const post of posts) {
    const href = post.match(/<h2>.*?href="([^"]+)"/s)[1];
    assert.match(post, /<\/h2>.*?<p>.+?<\/p>.*?<time\b/s, href);
    assert.doesNotMatch(post.match(/<header>.*?<\/header>/s)[0], /<time\b/, href);
    const date = post.match(/<time datetime="([\d-]+)"/)[1];
    const [year, month, day] = date.split('-');
    const index = archive.indexOf(`href="${href}"`);
    assert.ok(index >= 0, href);
    const before = archive.slice(0, index);
    assert.equal(before.match(/<h2\b[^>]*>\d+/g)?.at(-1)?.split('>').pop(), year, href);
    assert.equal(before.match(/<h3>\d+ 月/g)?.at(-1), `<h3>${Number(month)} 月`, href);
    const link = archive.slice(index, archive.indexOf('</a>', index));
    assert.ok(link.includes(`datetime="${date}`) && link.includes(`>${day} 日</time>`), href);
    assert.ok(!previous || previous >= date, href);
    previous = date;
  }
});

test('physical engineering and computing topics are reachable', () => {
  for (const route of ['vision-2d','geometry-3d','planning-control','embedded','electronics','electrical','mechanics']) {
    assert.ok(existsSync(join(root, 'knowledge/physical', route, 'index.html')), route);
  }
  assert.match(html('knowledge/computing/architecture'), /微机原理/);
  assert.match(html('knowledge/physical/electrical'), /低压电气/);
  assert.match(html('knowledge/physical/planning-control'), /运动规划/);
});

test('KaTeX output and local search assets are generated', () => {
  assert.match(html('knowledge/mathematics/linear-algebra'), /katex/);
  const index = readdirSync(root, {recursive: true}).find(name => /search-index[^/\\]*\.json$/.test(name));
  assert.ok(index, 'local search index');
  const [{documents}] = JSON.parse(readFileSync(join(root, index), 'utf8'));
  for (const path of ['/blog/numpy-forward-pass/', '/knowledge/ai/agent/', '/projects/']) {
    assert.ok(documents.some(doc => doc.u === path && doc.t), path);
  }
});

test('legacy pages and RSS resolve as static resources', () => {
  for (const [page, path] of [['', '/blog/rss.xml'], ['', '/legacy/'], ['blog/archive', '/archives/'],
    ['blog/linux-rocketmq', '/2024/12/12/first-blog-241212/']]) {
    assert.ok(html(page).includes(`href="${path}"`), path);
    const file = path.endsWith('/') ? path + 'index.html' : path;
    assert.ok(existsSync(join(root, file)), file);
  }
});
