import type { SectionCache } from 'obsidian';

const prose = new Set(['paragraph', 'text', 'list', 'blockquote', 'callout', 'table']);

function plainLine(line: string): string {
	return line
		.replace(/^\s*(?:>\s*)+/, '')
		.replace(/^\[![^\]]+\][+-]?\s*/, '')
		.replace(/^\s*[-+*]\s+(?:\[[^\]]\]\s+)?/, '• ')
		.replace(/!\[\[[^\]]*\]\]|!\[[^\]]*\]\([^)]*\)/g, '')
		.replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (_, path: string, alias?: string) => alias ?? path)
		.replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
		.replace(/<\/?[a-zA-Z][^>]*>/g, '')
		.replace(/(\*\*|__|~~|==|`)(.+?)\1/g, '$2')
		.replace(/\*([^*]+)\*/g, '$1')
		.replace(/\s+\^[\w-]+\s*$/, '')
		.trim();
}

// Use the same source lines as the rail. Stop before any heading, including
// a child heading. Only inspect a small prefix even for very long sections.
export function excerpt(
	blocks: readonly SectionCache[], lineAt: (line: number) => string,
	headingLine: number, nextHeadingLine: number,
): string {
	let low = 0;
	let high = blocks.length;
	while (low < high) {
		const mid = (low + high) >>> 1;
		if (blocks[mid]!.position.start.line <= headingLine) low = mid + 1;
		else high = mid;
	}

	const lines: string[] = [];
	let budget = 4096;
	let comment = false;
	for (let i = low; i < blocks.length && budget > 0; i++) {
		const { type, position } = blocks[i]!;
		if (position.start.line >= nextHeadingLine || type === 'heading') break;
		if (!prose.has(type)) continue;
		const end = Math.min(position.end.line, nextHeadingLine - 1);
		for (let n = position.start.line; n <= end && budget > 0; n++) {
			const raw = lineAt(n).slice(0, budget);
			budget -= raw.length + 1;
			let visible = '';
			for (const [index, part] of raw.split('%%').entries()) {
				if (index > 0) comment = !comment;
				if (!comment) visible += part;
			}
			const text = plainLine(visible);
			if (!text || text === '•' || /^[| :-]+$/.test(text)) continue;
			lines.push(text);
			if (lines.length === 4) return lines.join('\n');
		}
	}
	return lines.join('\n');
}
