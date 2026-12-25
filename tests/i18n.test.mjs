import assert from 'node:assert/strict';
import test from 'node:test';
import { messagesFor, parseLanguageSetting, resolveLanguage } from '../src/i18n.ts';

test('parses saved language settings and falls back to auto', () => {
	assert.equal(parseLanguageSetting('zh'), 'zh');
	assert.equal(parseLanguageSetting('en'), 'en');
	assert.equal(parseLanguageSetting('auto'), 'auto');
	assert.equal(parseLanguageSetting(undefined), 'auto');
	assert.equal(parseLanguageSetting('ja'), 'auto');
	assert.equal(parseLanguageSetting(42), 'auto');
});

test('resolves auto from Obsidian language and honors explicit overrides', () => {
	assert.equal(resolveLanguage('auto', 'zh'), 'zh');
	assert.equal(resolveLanguage('auto', 'zh-CN'), 'zh');
	assert.equal(resolveLanguage('auto', 'zh-TW'), 'zh');
	assert.equal(resolveLanguage('auto', 'en'), 'en');
	assert.equal(resolveLanguage('auto', 'ja'), 'en');
	assert.equal(resolveLanguage('auto', ''), 'en');
	assert.equal(resolveLanguage('zh', 'en'), 'zh');
	assert.equal(resolveLanguage('en', 'zh-CN'), 'en');
});

test('provides localized labels for both Chinese and English', () => {
	const zh = messagesFor('zh');
	const en = messagesFor('en');
	assert.equal(zh.navLabel, '笔记标题');
	assert.equal(zh.headingLabel(2, '总结'), '2 级标题，总结');
	assert.equal(en.navLabel, 'Note headings');
	assert.equal(en.headingLabel(2, 'Summary'), 'Heading level 2, Summary');
});
