/**
 * Vim-style keyboard navigation for the terminal edition.
 *
 * Markup opts in with two attributes:
 *   - `data-nav-section` on a group (readme, writing, projects…)
 *   - `data-nav-item` on each focusable link/button inside it
 *
 * Moving "to" an item focuses it, so Enter activates it natively and the
 * `focus-visible` style is the highlight. No hidden cursor state to drift.
 *
 * Reading pages also mark their long-form text with `data-nav-read`. There
 * j / k scroll a line at a time instead, see `readLine`.
 */

export interface KeymapActions {
	/** The element holding the navigable sections, usually the main pane. */
	root: () => HTMLElement | undefined;
	/** Element that scrolls the main pane, for gg / G. */
	scroller: () => HTMLElement | undefined;
	command: () => void;
	search: () => void;
	insert: () => void;
	help: () => void;
	escape: () => void;
}

const isVisible = (el: HTMLElement) => el.getClientRects().length > 0;

export function navItems(root: HTMLElement): HTMLElement[] {
	return [...root.querySelectorAll<HTMLElement>('[data-nav-item]')].filter(isVisible);
}

export function navSections(root: HTMLElement): HTMLElement[][] {
	return [...root.querySelectorAll<HTMLElement>('[data-nav-section]')]
		.map((s) => [...s.querySelectorAll<HTMLElement>('[data-nav-item]')].filter(isVisible))
		.filter((items) => items.length > 0);
}

function currentItem(root: HTMLElement): HTMLElement | null {
	const active = document.activeElement;
	return active instanceof HTMLElement && root.contains(active)
		? active.closest<HTMLElement>('[data-nav-item]')
		: null;
}

function go(el: HTMLElement | undefined, block: ScrollLogicalPosition = 'nearest') {
	if (!el) return;
	el.focus({ preventScroll: true });
	el.scrollIntoView({ block, behavior: 'smooth' });
}

export function moveItem(root: HTMLElement, delta: 1 | -1) {
	const items = navItems(root);
	if (items.length === 0) return;
	const index = items.indexOf(currentItem(root) as HTMLElement);
	if (index === -1) return go(delta > 0 ? items[0] : items[items.length - 1]);
	go(items[Math.min(items.length - 1, Math.max(0, index + delta))]);
}

export function moveSection(root: HTMLElement, delta: 1 | -1) {
	const sections = navSections(root);
	if (sections.length === 0) return;
	const current = currentItem(root);
	const index = current ? sections.findIndex((items) => items.includes(current)) : -1;
	const target =
		index === -1
			? delta > 0
				? 0
				: sections.length - 1
			: Math.min(sections.length - 1, Math.max(0, index + delta));
	go(sections[target][0], 'center');
}

/** Fallback scroll step when the reading region's line-height is `normal`. */
const DEFAULT_LINE_PX = 24;
/** Slack for sub-pixel scroll positions when checking the ends. */
const EDGE_PX = 2;

/** The long-form text on reading pages (a post), marked with `data-nav-read`. */
function readRegion(root: HTMLElement): HTMLElement | null {
	return root.querySelector<HTMLElement>('[data-nav-read]');
}

function lineHeight(el: HTMLElement): number {
	const px = parseFloat(getComputedStyle(el).lineHeight);
	return Number.isFinite(px) && px > 0 ? px : DEFAULT_LINE_PX;
}

/**
 * j / k on a reading page. Scrolls a line at a time, like vim's j / k.
 * Once focus is on a nav item (after J, or after j at the bottom), it moves
 * between items. k on the first item goes back to scrolling.
 */
export function readLine(root: HTMLElement, scroller: HTMLElement, delta: 1 | -1) {
	const read = readRegion(root);
	if (!read) return moveItem(root, delta);

	const items = navItems(root);
	const current = currentItem(root);
	const index = current ? items.indexOf(current) : -1;

	if (index !== -1) {
		if (delta < 0 && index === 0) current!.blur();
		else return moveItem(root, delta);
	} else if (delta > 0) {
		const atBottom = scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - EDGE_PX;
		if (atBottom && items.length > 0) return go(items[0]);
	}

	scroller.scrollBy({ top: delta * lineHeight(read) });
}

export function isEditable(target: EventTarget | null): boolean {
	if (!(target instanceof HTMLElement)) return false;
	return (
		target.isContentEditable ||
		target instanceof HTMLInputElement ||
		target instanceof HTMLTextAreaElement ||
		target instanceof HTMLSelectElement
	);
}

const G_CHORD_MS = 500;

/** Builds the window `keydown` handler. */
export function createKeymap(actions: KeymapActions) {
	let lastG = 0;

	return function onKeydown(e: KeyboardEvent) {
		if (e.defaultPrevented || e.altKey || e.metaKey || e.isComposing) return;

		if (isEditable(e.target)) {
			if (e.key === 'Escape') {
				(e.target as HTMLElement).blur();
				actions.escape();
			}
			return;
		}

		const root = actions.root();
		if (!root) return;

		const handled = (fn: () => void) => {
			e.preventDefault();
			fn();
		};

		if (e.ctrlKey) {
			// Ctrl+J opens downloads in some browsers; J/K and ]/[ are the fallbacks.
			if (e.key === 'j' || e.key === 'J') handled(() => moveSection(root, 1));
			else if (e.key === 'k' || e.key === 'K') handled(() => moveSection(root, -1));
			return;
		}

		const scroller = actions.scroller();
		const line = (delta: 1 | -1) =>
			scroller ? readLine(root, scroller, delta) : moveItem(root, delta);

		switch (e.key) {
			case 'j':
				return handled(() => line(1));
			case 'k':
				return handled(() => line(-1));
			case 'J':
			case ']':
				return handled(() => moveSection(root, 1));
			case 'K':
			case '[':
				return handled(() => moveSection(root, -1));
			case 'g': {
				const now = Date.now();
				if (now - lastG < G_CHORD_MS) {
					lastG = 0;
					return handled(() => {
						actions.scroller()?.scrollTo({ top: 0, behavior: 'smooth' });
						go(navItems(root)[0], 'center');
					});
				}
				lastG = now;
				return;
			}
			case 'G':
				return handled(() => {
					const scroller = actions.scroller();
					scroller?.scrollTo({ top: scroller.scrollHeight, behavior: 'smooth' });
					go(navItems(root).at(-1), 'center');
				});
			case ':':
				return handled(actions.command);
			case '/':
				return handled(actions.search);
			case 'i':
				return handled(actions.insert);
			case '?':
				return handled(actions.help);
			case 'Escape':
				(document.activeElement as HTMLElement | null)?.blur?.();
				return actions.escape();
		}
	};
}
