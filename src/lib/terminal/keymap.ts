/**
 * Vim-style keyboard navigation for the terminal edition.
 *
 * Markup opts in with two attributes:
 *   - `data-nav-section` on a group (readme, writing, projects…)
 *   - `data-nav-item` on each focusable link/button inside it
 *
 * Moving "to" an item focuses it, so Enter activates it natively and the
 * `focus-visible` style is the highlight. No hidden cursor state to drift.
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

		switch (e.key) {
			case 'j':
				return handled(() => moveItem(root, 1));
			case 'k':
				return handled(() => moveItem(root, -1));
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
