import { readFile, readdir, writeFile } from 'node:fs/promises';

const dictionaries = {};
for (const file of (await readdir('locale')).sort()) {
  const { meta } = JSON.parse(await readFile('locale/' + file, 'utf8'));
  dictionaries[file.replace(/\.json$/, '')] = { label: meta.title };
}
const template = await readFile('src/client.template.js', 'utf8');
await writeFile('client.js', template.replace('DSH_LABEL_DICTIONARIES', () => JSON.stringify(dictionaries)));
