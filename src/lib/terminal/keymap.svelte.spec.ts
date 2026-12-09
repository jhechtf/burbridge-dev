import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { createKeymap, type KeymapActions } from './keymap';

let root: HTMLElement;
let actions: KeymapActions;
let onKeydown: (e: KeyboardEvent) => void;

const press = (key: string, init: KeyboardEventInit = {}, target: EventTarget = document.body) => {
	const event = new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true, ...init });
	Object.defineProperty(event, 'target', { value: target });
	onKeydown(event);
	return event;
};

const active = () => (document.activeElement as HTMLElement).dataset.testid;

beforeEach(() => {
	root = document.createElement('main');
	root.innerHTML = `
		<section data-nav-section>
			<a href="#a" data-nav-item data-testid="a1">a1</a>
			<a href="#b" data-nav-item data-testid="a2">a2</a>
		</section>
		<section data-nav-section>
			<a href="#c" data-nav-item data-testid="b1">b1</a>
		</section>
		<input data-testid="prompt" />
	`;
	document.body.append(root);
	actions = {
		root: () => root,
		scroller: () => root,
		command: vi.fn(),
		search: vi.fn(),
		insert: vi.fn(),
		help: vi.fn(),
		escape: vi.fn()
	};
	onKeydown = createKeymap(actions);
});

afterEach(() => root.remove());

describe('keymap', () => {
	it('moves between items with j and k', () => {
		press('j');
		expect(active()).toBe('a1');
		press('j');
		expect(active()).toBe('a2');
		press('j');
		expect(active()).toBe('b1');
		press('j');
		expect(active()).toBe('b1');
		press('k');
		expect(active()).toBe('a2');
	});

	it('jumps between sections', () => {
		press('j');
		press('J');
		expect(active()).toBe('b1');
		press('k', { ctrlKey: true });
		expect(active()).toBe('a1');
		press(']');
		expect(active()).toBe('b1');
	});

	it('ignores keys while typing, except Escape', () => {
		const input = root.querySelector('input')!;
		input.focus();
		const event = press('j', {}, input);
		expect(event.defaultPrevented).toBe(false);
		expect(active()).toBe('prompt');
		press('Escape', {}, input);
		expect(actions.escape).toHaveBeenCalled();
	});

	it('opens command and search modes', () => {
		press(':');
		press('/');
		expect(actions.command).toHaveBeenCalledOnce();
		expect(actions.search).toHaveBeenCalledOnce();
	});
});
