export type LanguageSetting = 'auto' | 'zh' | 'en';
export type ResolvedLanguage = 'zh' | 'en';

export interface Messages {
	languageName: string;
	languageDesc: string;
	languageAuto: string;
	languageZh: string;
	languageEn: string;
	showLevelName: string;
	showLevelDesc: string;
	levelColorName: string;
	levelColorDesc: string;
	levelColorGray: string;
	levelColorGreen: string;
	showExcerptName: string;
	showExcerptDesc: string;
	saveError: string;
	navLabel: string;
	headingLabel: (level: number, title: string) => string;
}

const MESSAGES: Record<ResolvedLanguage, Messages> = {
	zh: {
		languageName: '语言',
		languageDesc: '选择插件界面语言，或自动跟随 Obsidian。',
		languageAuto: '跟随 Obsidian',
		languageZh: '简体中文',
		languageEn: 'English',
		showLevelName: '显示标题级别标识',
		showLevelDesc: '在悬浮卡片的标题前显示级别，关闭后标题与正文左对齐。',
		levelColorName: '标题级别标识颜色',
		levelColorDesc: '更改悬浮卡片中级别标识的文字和边框颜色。',
		levelColorGray: '灰色',
		levelColorGreen: '绿色',
		showExcerptName: '显示正文预览',
		showExcerptDesc: '在标题下方显示最多三行正文。',
		saveError: '无法保存导航条设置，请检查笔记库的写入权限。',
		navLabel: '笔记标题',
		headingLabel: (level, title) => `${level} 级标题，${title}`,
	},
	en: {
		languageName: 'Language',
		languageDesc: 'Choose the plugin interface language, or follow Obsidian.',
		languageAuto: 'Follow Obsidian',
		languageZh: '简体中文',
		languageEn: 'English',
		showLevelName: 'Show heading level badge',
		showLevelDesc: 'Show the heading level before the title in the preview card. When off, the title aligns with the excerpt.',
		levelColorName: 'Heading level badge color',
		levelColorDesc: 'Change the text and border color of the level badge in the preview card.',
		levelColorGray: 'Gray',
		levelColorGreen: 'Green',
		showExcerptName: 'Show text preview',
		showExcerptDesc: 'Show up to three lines of body text below the heading.',
		saveError: 'Could not save Heading Ripple settings. Check write permissions for this vault.',
		navLabel: 'Note headings',
		headingLabel: (level, title) => `Heading level ${level}, ${title}`,
	},
};

export function parseLanguageSetting(value: unknown): LanguageSetting {
	return value === 'zh' || value === 'en' ? value : 'auto';
}

export function resolveLanguage(setting: LanguageSetting, appLanguage: string): ResolvedLanguage {
	if (setting === 'zh' || setting === 'en') return setting;
	return appLanguage.trim().toLowerCase().startsWith('zh') ? 'zh' : 'en';
}

export function messagesFor(language: ResolvedLanguage): Messages {
	return MESSAGES[language];
}
