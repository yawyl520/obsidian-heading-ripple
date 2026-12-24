import test from 'node:test';
import assert from 'node:assert/strict';
import { sectionAt, sameOutline } from '../src/outline.ts';

const sections = [
	{ title: '笔记', level: 1, line: 2 },
	{ title: '总结', level: 2, line: 15 },
	{ title: '总结', level: 3, line: 28 },
];

test('empty notes and preambles have no highlighted section', () => {
	assert.equal(sectionAt([], 0), -1);
	assert.equal(sectionAt(sections, 1), -1);
});

test('tracks repeated headings by source line, including fractional scroll', () => {
	assert.equal(sectionAt(sections, 2), 0);
	assert.equal(sectionAt(sections, 14.7), 0);
	assert.equal(sectionAt(sections, 15), 1);
	assert.equal(sectionAt(sections, 27.5), 1);
	assert.equal(sectionAt(sections, 28), 2);
	assert.equal(sectionAt(sections, 100), 2);
});

test('reacts to title, level or line changes, insertions and removals', () => {
	assert.ok(sameOutline(sections, structuredClone(sections)));
	for (const patch of [{ title: '结果' }, { level: 4 }, { line: 9 }]) {
		const copy = structuredClone(sections);
		Object.assign(copy[0], patch);
		assert.ok(!sameOutline(sections, copy));
	}
	assert.ok(!sameOutline(sections, sections.slice(1)));
	assert.ok(!sameOutline([], sections));
});
