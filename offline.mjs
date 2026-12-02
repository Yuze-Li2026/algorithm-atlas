import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const output = resolve(process.argv[2] || 'out');
const read = file => readFileSync('docs/' + file, 'utf8');
const scriptTag = file => '<script>\n' + read(file)
  .replace(/^\/\/# sourceMappingURL=.*$/gm, '')
  .replace(/<\/script/gi, '<\\/script') + '\n</script>';
const license = read('marked-LICENSE.md');
const icon = 'data:image/svg+xml,' + encodeURIComponent(read('icon.svg').trim());
const tree = 'data:image/png;base64,' + readFileSync('docs/learning-tree.png').toString('base64');

const html = read('index.html')
  .replace('href="icon.svg"', () => 'href="' + icon + '"')
  .replace(/\r?\n  <link rel="(?:manifest|apple-touch-icon)"[^>]+>/g, '')
  .replace('<link rel="stylesheet" href="styles.css">', () => '<style>\n' +
    read('styles.css').replace('url("learning-tree.png")', 'url("' + tree + '")') + '</style>')
  .replace(/\r?\n  <script defer src="(?:marked|data|tree|app|pwa)\.js"><\/script>/g, '')
  .replace('</body>', () => '<!-- Marked license\n' + license + '\n-->\n' +
    ['marked.js', 'data.js', 'tree.js', 'app.js'].map(scriptTag).join('\n') + '\n</body>');

mkdirSync(output, { recursive: true });
writeFileSync(resolve(output, 'DivCon.html'), html);
