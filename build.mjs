import { build } from 'esbuild';
import { copyFile, mkdir, readFile } from 'node:fs/promises';

const readJSON = async path => JSON.parse(await readFile(path, 'utf8'));
const manifest = await readJSON('manifest.json');
const pkg = await readJSON('package.json');
if (manifest.id !== 'andy-heading-ripple' || manifest.id !== pkg.name || manifest.version !== pkg.version) {
	throw new Error('Check the plugin ID and version in manifest.json and package.json.');
}
const outdir = `dist/${manifest.id}`;
await mkdir(outdir, { recursive: true });
await build({
	entryPoints: ['src/main.ts'],
	bundle: true,
	format: 'cjs',
	target: 'es2021',
	external: ['obsidian'],
	outdir,
	minify: true,
});
for (const file of ['manifest.json', 'styles.css']) {
	await copyFile(file, `${outdir}/${file}`);
}
