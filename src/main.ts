import { Component, MarkdownView, Notice, Plugin, PluginSettingTab, Setting, type TFile } from 'obsidian';
import { type Heading, sameOutline, sectionAt } from './outline';
import { excerpt } from './excerpt';

interface RailSettings {
	showLevel: boolean;
	showExcerpt: boolean;
	levelColor: 'gray' | 'green';
}

export default class HeadingRailPlugin extends Plugin {
	async onload(): Promise<void> {
		const { workspace, metadataCache } = this.app;
		const rails = new Map<MarkdownView, HeadingRail>();
		const saved: unknown = await this.loadData();
		const data = saved && typeof saved === 'object' ? saved : {};
		let settings: RailSettings = {
			showExcerpt: !('showExcerpt' in data && data.showExcerpt === false),
			showLevel: !('showLevel' in data && data.showLevel === false),
			levelColor: 'levelColor' in data && data.levelColor === 'green' ? 'green' : 'gray',
		};
		this.addSettingTab(new HeadingRailSettings(this, () => settings, async next => {
			await this.saveData(next);
			settings = next;
			for (const rail of rails.values()) rail.applySettings(settings);
		}));

		const refresh = (view: MarkdownView) => {
			const file = view.file;
			const headings = file ? metadataCache.getFileCache(file)?.headings : undefined;
			let rail = rails.get(view);
			if (!file || !headings?.length) {
				if (rail) {
					this.removeChild(rail);
					rails.delete(view);
				}
				return;
			}
			if (!rail) {
				rail = this.addChild(new HeadingRail(view));
				rail.applySettings(settings);
				rails.set(view, rail);
			}
			rail.update(file, headings.map(h => ({
				line: h.position.start.line, level: h.level, title: h.heading,
			})));
		};

		const sync = () => {
			const open = new Set<MarkdownView>();
			for (const leaf of workspace.getLeavesOfType('markdown')) {
				if (leaf.view instanceof MarkdownView) {
					open.add(leaf.view);
					refresh(leaf.view);
				}
			}
			for (const [view, rail] of rails) {
				if (!open.has(view)) {
					this.removeChild(rail);
					rails.delete(view);
				}
			}
		};

		let disposed = false;
		this.register(() => { disposed = true; });
		workspace.onLayoutReady(() => {
			if (disposed) return;
			this.registerEvent(workspace.on('layout-change', sync));
			this.registerEvent(workspace.on('file-open', sync));
			this.registerEvent(workspace.on('active-leaf-change', sync));
			this.registerEvent(metadataCache.on('changed', file => {
				for (const leaf of workspace.getLeavesOfType('markdown')) {
					if (leaf.view instanceof MarkdownView && leaf.view.file === file) refresh(leaf.view);
				}
			}));
			sync();
		});
	}
}

class HeadingRailSettings extends PluginSettingTab {
	constructor(
		plugin: Plugin,
		private readonly getSettings: () => RailSettings,
		private readonly saveSettings: (settings: RailSettings) => Promise<void>,
	) {
		super(plugin.app, plugin);
	}

	display(): void {
		this.containerEl.empty();
		const visibility = new Setting(this.containerEl)
			.setName('显示标题级别标识')
			.setDesc('在悬浮卡片的标题前显示级别，关闭后标题与正文左对齐。');
		const color = new Setting(this.containerEl)
			.setName('标题级别标识颜色')
			.setDesc('更改悬浮卡片中级别标识的文字和边框颜色。');
		const preview = new Setting(this.containerEl)
			.setName('显示正文预览')
			.setDesc('在标题下方显示最多三行正文。');
		const sample = color.controlEl.createSpan({
			cls: 'andy-heading-ripple-level', text: 'H3', attr: { 'aria-hidden': 'true' },
		});
		const update = async (change: Partial<RailSettings>) => {
			for (const control of [visibility, color, preview]) control.setDisabled(true);
			try {
				await this.saveSettings({ ...this.getSettings(), ...change });
			} catch {
				new Notice('无法保存导航条设置，请检查笔记库的写入权限。');
				this.display();
				return;
			}
			for (const control of [visibility, color, preview]) control.setDisabled(false);
			render();
		};
		const render = () => {
			const { levelColor, showLevel } = this.getSettings();
			sample.dataset.color = levelColor;
			color.settingEl.toggle(showLevel);
		};
		visibility.addToggle(toggle => toggle
			.setValue(this.getSettings().showLevel)
			.onChange(showLevel => update({ showLevel })));
		preview.addToggle(toggle => toggle
			.setValue(this.getSettings().showExcerpt)
			.onChange(showExcerpt => update({ showExcerpt })));
		color.addDropdown(menu => menu
			.addOption('gray', '灰色')
			.addOption('green', '绿色')
			.setValue(this.getSettings().levelColor)
			.onChange(async levelColor => {
				if (levelColor === 'green' || levelColor === 'gray') await update({ levelColor });
			}));
		render();
	}
}

class HeadingRail extends Component {
	private file?: TFile;
	private jumped = false;
	private headings: Heading[] = [];
	private buttons: HTMLButtonElement[] = [];
	private current = -1;
	private hovered = -1;
	private previewed?: HTMLButtonElement;
	private readonly root: HTMLElement;
	private readonly list: HTMLElement;
	private readonly tip: HTMLElement;
	private readonly level: HTMLElement;
	private readonly title: HTMLElement;
	private readonly body: HTMLElement;
	private showExcerpt = true;
	private readingLines?: string[];

	constructor(private readonly view: MarkdownView) {
		super();
		this.root = view.contentEl.createEl('nav', { cls: 'andy-heading-ripple' });
		// Obsidian also displays aria-label as a tooltip. Use a hidden name instead.
		const id = `andy-heading-ripple-${crypto.randomUUID()}`;
		this.root.createSpan({ text: '笔记标题', attr: { id, hidden: '' } });
		this.root.setAttr('aria-labelledby', id);
		this.list = this.root.createDiv('andy-heading-ripple-list');
		this.tip = this.root.createDiv({
			cls: 'andy-heading-ripple-tip', attr: { 'aria-hidden': 'true' },
		});
		const header = this.tip.createDiv('andy-heading-ripple-header');
		this.level = header.createSpan('andy-heading-ripple-level');
		this.title = header.createSpan('andy-heading-ripple-title');
		this.body = this.tip.createDiv({ cls: 'andy-heading-ripple-excerpt', attr: { id: `${id}-excerpt` } });
		this.tip.hidden = true;
	}

	applySettings({ levelColor, showLevel, showExcerpt }: RailSettings): void {
		this.showExcerpt = showExcerpt;
		if (!showExcerpt) this.readingLines = undefined;
		this.level.dataset.color = levelColor;
		this.level.hidden = !showLevel;
		if (this.previewed) this.showTitle(this.previewed);
	}

	onload(): void {
		const host = this.view.contentEl;
		host.addClass('andy-heading-ripple-host');
		this.register(() => {
			this.root.remove();
			host.removeClass('andy-heading-ripple-host');
		});

		const hide = () => this.hideTitle();
		const preview = (event: UIEvent) => {
			const button = this.buttonFor(event);
			if (button) this.showTitle(button);
		};
		let keyboardNavigation = false;
		const hover = (event: PointerEvent) => {
			const button = this.buttonFor(event);
			if (!button) return;
			this.setHovered(button);
			if (button !== this.previewed) this.showTitle(button);
		};
		this.registerDomEvent(this.list, 'pointerover', event => {
			if (!keyboardNavigation) hover(event);
		});
		this.registerDomEvent(this.list, 'pointermove', event => {
			if (!keyboardNavigation) return;
			keyboardNavigation = false;
			hover(event);
		});
		this.registerDomEvent(this.list, 'pointerleave', () => this.setHovered(null));
		this.registerDomEvent(this.list, 'focusin', preview);
		this.registerDomEvent(this.root, 'pointerleave', () => {
			if (!keyboardNavigation) hide();
		});
		this.registerDomEvent(this.list, 'focusout', () => {
			keyboardNavigation = false;
			hide();
		});
		this.registerDomEvent(this.list, 'scroll', () => {
			// Home/End can scroll a different row underneath a stationary pointer.
			if (keyboardNavigation) {
				const focused = this.list.querySelector<HTMLButtonElement>('button:focus');
				if (focused) this.showTitle(focused);
				return;
			}
			const hovered = this.list.querySelector<HTMLButtonElement>('button:hover');
			this.setHovered(hovered);
			const target = hovered ?? this.list.querySelector<HTMLButtonElement>('button:focus-visible');
			if (target) this.showTitle(target);
			else hide();
		});
		this.registerDomEvent(this.list, 'keydown', event => {
			const button = this.buttonFor(event);
			if (!button) return;
			const index = Number(button.dataset.index);
			let next: number;
			switch (event.key) {
				case 'ArrowUp': next = index - 1; break;
				case 'ArrowDown': next = index + 1; break;
				case 'Home': next = 0; break;
				case 'End': next = this.buttons.length - 1; break;
				case 'Escape': keyboardNavigation = false; hide(); return;
				default: return;
			}
			event.preventDefault();
			event.stopPropagation();
			this.setHovered(null);
			this.buttons[next]?.focus();
			keyboardNavigation = true;
		});
		this.registerDomEvent(this.list, 'click', event => {
			const button = this.buttonFor(event);
			if (!button || this.view.file !== this.file) return;
			const index = Number(button.dataset.index);
			const heading = this.headings[index];
			if (!heading) return;
			hide();
			// applyScroll may leave part of the previous section above the target,
			// especially near the end of a file. Preserve the explicit selection.
			this.jumped = true;
			this.highlight(index);
			if (this.view.getMode() === 'source') {
				this.view.editor.setCursor({ line: heading.line, ch: 0 });
				this.view.editor.focus();
			}
			this.view.currentMode.applyScroll(heading.line);
		});

		const resume = () => { this.jumped = false; };
		this.registerDomEvent(host, 'wheel', resume, { capture: true, passive: true });
		this.registerDomEvent(host, 'pointerdown', resume, true);
		this.registerDomEvent(host, 'keydown', resume, true);

		// Scroll events do not bubble. Listen in capture phase on this pane only.
		this.registerDomEvent(host, 'scroll', event => {
			if (event.target !== this.list && event.target !== this.tip) this.followScroll();
		}, { capture: true, passive: true });
		const observer = new ResizeObserver(() => {
			if (!this.tip.hidden) {
				const target = this.list.querySelector<HTMLButtonElement>('button:hover, button:focus-visible');
				if (target) this.showTitle(target);
				else hide();
			}
			this.followScroll();
		});
		observer.observe(host);
		this.register(() => observer.disconnect());
	}

	update(file: TFile, headings: Heading[]): void {
		this.readingLines = undefined;
		if (this.file === file && sameOutline(this.headings, headings)) {
			if (this.previewed) this.showTitle(this.previewed);
			return;
		}
		if (file !== this.file) this.list.scrollTop = 0;
		this.file = file;
		this.jumped = false;
		this.headings = headings;
		this.current = -1;
		this.hovered = -1;
		this.hideTitle();
		this.list.empty();
		this.buttons = headings.map(({ level, title }, index) => {
			const button = this.list.createEl('button', {
				cls: 'andy-heading-ripple-mark',
				attr: { type: 'button', 'data-index': index },
			});
			button.createSpan({ cls: 'andy-heading-ripple-label', text: `${level} 级标题，${title}` });
			return button;
		});
		this.followScroll();
	}

	private buttonFor(event: UIEvent): HTMLButtonElement | null {
		const target = event.targetNode;
		return target && target.instanceOf(HTMLButtonElement) ? target : null;
	}

	// Only the pointer and its three nearest neighbours on each side affect length.
	// Keep this independent of the current section and keyboard focus.
	private setHovered(button: HTMLButtonElement | null): void {
		const next = button ? Number(button.dataset.index) : -1;
		if (next === this.hovered) return;
		const radius = 3;
		for (let offset = -radius; offset <= radius; offset++) {
			const previous = this.hovered + offset;
			if (this.hovered >= 0 && (next < 0 || Math.abs(previous - next) > radius)) {
				this.buttons[previous]?.removeAttribute('data-distance');
			}
			if (next >= 0) this.buttons[next + offset]?.setAttr('data-distance', Math.abs(offset));
		}
		this.hovered = next;
	}

	private hideTitle(): void {
		this.tip.hidden = true;
		this.previewed?.removeClass('is-previewing');
		this.previewed?.removeAttribute('aria-describedby');
		this.body.empty();
		this.previewed = undefined;
		this.list.removeClass('has-preview');
	}

	private getExcerpt(index: number, lineNumber: number): string {
		if (!this.showExcerpt || !this.file) return '';
		const sections = this.view.app.metadataCache.getFileCache(this.file)?.sections ?? [];
		return excerpt(sections, line => {
			if (this.view.getMode() === 'source') {
				const editor = this.view.editor;
				return line < editor.lineCount() ? editor.getLine(line) : '';
			}
			this.readingLines ??= this.view.getViewData().split(/\r?\n/);
			return this.readingLines[line] ?? '';
		}, lineNumber, this.headings[index + 1]?.line ?? Infinity);
	}

	private showTitle(button: HTMLButtonElement): void {
		const index = Number(button.dataset.index);
		const heading = this.headings[index];
		if (!heading || !this.file || this.view.file !== this.file) return;
		const text = this.getExcerpt(index, heading.line);
		this.previewed?.removeClass('is-previewing');
		this.previewed?.removeAttribute('aria-describedby');
		this.previewed = button;
		button.addClass('is-previewing');
		this.list.addClass('has-preview');
		this.level.setText(`H${heading.level}`);
		this.title.setText(heading.title);
		this.body.setText(text);
		this.body.hidden = !text;
		if (text) button.setAttr('aria-describedby', this.body.id);
		this.tip.hidden = false;
		this.tip.scrollTop = 0;
		this.tip.toggleClass('is-scrollable', this.tip.scrollHeight > this.tip.clientHeight);
		const bounds = this.root.getBoundingClientRect();
		const mark = button.getBoundingClientRect();
		const center = mark.top - bounds.top + mark.height / 2;
		const height = this.tip.offsetHeight;
		const top = Math.max(4, Math.min(center - height / 2, bounds.height - height - 4));
		this.tip.setCssProps({ '--andy-heading-ripple-top': `${top}px` });
	}

	private followScroll(): void {
		if (this.jumped || !this.root.isShown() || !this.headings.length) return;
		this.highlight(sectionAt(this.headings, this.view.currentMode.getScroll()));
	}

	private highlight(index: number): void {
		if (index === this.current) return;
		this.buttons[this.current]?.removeAttribute('aria-current');
		this.current = index;
		const button = this.buttons[index];
		if (!button) return;
		button.setAttr('aria-current', 'location');
		if (this.list.matches(':hover, :focus-within')) return;
		const top = button.offsetTop;
		if (top < this.list.scrollTop || top + button.offsetHeight > this.list.scrollTop + this.list.clientHeight) {
			this.list.scrollTop = top - (this.list.clientHeight - button.offsetHeight) / 2;
		}
	}
}
