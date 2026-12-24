import assert from 'node:assert/strict';
import test from 'node:test';
import { excerpt } from '../src/excerpt.ts';

function block(type, start, end = start) {
	return { type, position: { start: { line: start }, end: { line: end } } };
}

test('keeps each repeated title separate and does not include child sections', () => {
	const lines = ['# 一', '文字', '## 一', '### 二', '末尾'];
	const blocks = [block('heading', 0), block('paragraph', 1), block('heading', 2),
		block('heading', 3), block('paragraph', 4)];
	assert.equal(excerpt(blocks, n => lines[n], 0, 2), '文字');
	assert.equal(excerpt(blocks, n => lines[n], 2, 3), '');
	assert.equal(excerpt(blocks, n => lines[n], 3, Infinity), '末尾');
});

test('skips code, media and comments and keeps links readable', () => {
	const lines = ['# 标题', '~~~', '代码', '~~~', '![[图.png]]', '%%注释%%', '**参见** [[章节|别名]]', '- [ ] [示例](https://example.org)'];
	const blocks = [block('heading', 0), block('code', 1, 3), block('paragraph', 4, 6), block('list', 7)];
	assert.equal(excerpt(blocks, n => lines[n], 0, Infinity), '参见 别名\n• 示例');
});

test('reads only a small prefix with one extra line for the visual ellipsis', () => {
	const blocks = [block('paragraph', 1, 100000)];
	let calls = 0;
	assert.equal(excerpt(blocks, () => String(++calls), 0, Infinity), '1\n2\n3\n4');
	assert.equal(calls, 4);
	assert.equal(excerpt([], () => '未索引', 0, 3), '');
});
