export interface Heading {
	line: number;
	level: number;
	title: string;
}

// Obsidian reports a fractional source line for both reading and editing.
export function sectionAt(headings: Heading[], line: number): number {
	let low = 0;
	let high = headings.length;
	while (low < high) {
		const mid = Math.floor((low + high) / 2);
		if (headings[mid]!.line <= line + 0.01) low = mid + 1;
		else high = mid;
	}
	return low - 1;
}

export function sameOutline(a: Heading[], b: Heading[]): boolean {
	return a.length === b.length && a.every((item, i) => {
		const other = b[i]!;
		return item.line === other.line && item.title === other.title && item.level === other.level;
	});
}
