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

describe('keymap on a reading page', () => {
	let scroller: HTMLElement;
	let scrollBy: ReturnType<typeof vi.fn>;

	const setScroll = (top: number, height = 1000, client = 200) => {
		Object.defineProperty(scroller, 'scrollTop', { value: top, configurable: true });
		Object.defineProperty(scroller, 'scrollHeight', { value: height, configurable: true });
		Object.defineProperty(scroller, 'clientHeight', { value: client, configurable: true });
	};

	beforeEach(() => {
		root.innerHTML = `
			<div data-nav-read style="line-height: 20px">long text</div>
			<nav data-nav-section>
				<a href="#up" data-nav-item data-testid="up">up</a>
				<a href="#older" data-nav-item data-testid="older">older</a>
			</nav>
		`;
		scroller = document.createElement('div');
		scrollBy = vi.fn();
		scroller.scrollBy = scrollBy as unknown as HTMLElement['scrollBy'];
		setScroll(0);
		actions.scroller = () => scroller;
		onKeydown = createKeymap(actions);
	});

	it('scrolls a line with j and k', () => {
		press('j');
		expect(scrollBy).toHaveBeenLastCalledWith({ top: 20 });
		press('k');
		expect(scrollBy).toHaveBeenLastCalledWith({ top: -20 });
		expect(document.activeElement).toBe(document.body);
	});

	it('moves onto the nav links at the bottom, and back to scrolling with k', () => {
		setScroll(800);
		press('j');
		expect(active()).toBe('up');
		press('j');
		expect(active()).toBe('older');
		press('k');
		press('k');
		expect(document.activeElement).toBe(document.body);
		expect(scrollBy).toHaveBeenLastCalledWith({ top: -20 });
	});
});
