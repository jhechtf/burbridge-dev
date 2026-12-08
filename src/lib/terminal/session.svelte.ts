import { browser } from '$app/environment';
import { getContext, setContext } from 'svelte';
import { run as runCommand, complete, type CommandResult } from './commands';
import { formatCwd, type Cwd, type DirNode, type Line } from './fs';

export interface ShellEnv {
	fs: DirNode;
	cwd: Cwd;
}

export type Mode = 'NORMAL' | 'INSERT' | 'COMMAND' | 'SEARCH';

export interface Tab {
	href: string;
	label: string;
}

export interface OutputEntry {
	id: number;
	cwd: string;
	input: string;
	lines: Line[];
}

const STORAGE_KEY = 'terminal-session';
const HELP_KEY = 'terminal-quickstart-hidden';
const MAX_OUTPUT = 50;
const MAX_HISTORY = 100;

export const DEFAULT_TABS: Tab[] = [
	{ href: '/terminal', label: 'readme.md' },
	{ href: '/terminal/writing', label: 'writing/' },
	{ href: '/terminal/projects', label: 'projects/' }
];

interface Persisted {
	history: string[];
	tabs: Tab[];
	coffee: number;
}

/**
 * Client-side state for the terminal edition: mode, tabs, shell output and
 * history, the quick-start toggle and the (very important) coffee meter.
 * One instance per terminal layout, shared through context.
 */
export class TerminalSession {
	mode = $state<Mode>('NORMAL');
	tabs = $state<Tab[]>([...DEFAULT_TABS]);
	output = $state<OutputEntry[]>([]);
	outputOpen = $state(true);
	history = $state<string[]>([]);
	helpVisible = $state(true);
	searchOpen = $state(false);
	coffee = $state(83);
	/** Candidates from the last ambiguous tab completion. */
	completions = $state<string[]>([]);

	#nextId = 0;
	#navigate: (href: string) => void;
	#env: () => ShellEnv;
	#focusPrompt: ((prefill?: string) => void) | undefined;

	constructor(options: { navigate: (href: string) => void; env: () => ShellEnv }) {
		this.#navigate = options.navigate;
		this.#env = options.env;
		if (browser) this.#restore();
	}

	get env(): ShellEnv {
		return this.#env();
	}

	#restore() {
		try {
			const saved = JSON.parse(sessionStorage.getItem(STORAGE_KEY) ?? 'null') as Persisted | null;
			if (saved) {
				this.history = saved.history ?? [];
				if (saved.tabs?.length) this.tabs = saved.tabs;
				if (typeof saved.coffee === 'number') this.coffee = saved.coffee;
			}
			this.helpVisible = localStorage.getItem(HELP_KEY) !== '1';
		} catch {
			// Storage can be unavailable (private mode, blocked cookies). Defaults are fine.
		}
	}

	persist() {
		if (!browser) return;
		try {
			const data: Persisted = { history: this.history, tabs: this.tabs, coffee: this.coffee };
			sessionStorage.setItem(STORAGE_KEY, JSON.stringify(data));
			localStorage.setItem(HELP_KEY, this.helpVisible ? '0' : '1');
		} catch {
			// See #restore.
		}
	}

	registerPrompt(focus: (prefill?: string) => void) {
		this.#focusPrompt = focus;
	}

	focusPrompt(prefill?: string) {
		this.#focusPrompt?.(prefill);
	}

	openTab(tab: Tab) {
		if (!this.tabs.some((t) => t.href === tab.href)) this.tabs.push(tab);
	}

	/** Closes a tab. Returns where to go if the closed tab was the active one. */
	closeTab(href: string, activeHref: string): string | undefined {
		const index = this.tabs.findIndex((t) => t.href === href);
		if (index === -1) return;
		this.tabs.splice(index, 1);
		if (href !== activeHref) return;
		return (this.tabs[index] ?? this.tabs[index - 1])?.href ?? '/terminal';
	}

	toggleHelp(show = !this.helpVisible) {
		this.helpVisible = show;
	}

	drinkCoffee() {
		this.coffee = Math.max(0, this.coffee - 1);
	}

	print(input: string, cwd: string, lines: Line[]) {
		this.output.push({ id: this.#nextId++, cwd, input, lines });
		if (this.output.length > MAX_OUTPUT) this.output.splice(0, this.output.length - MAX_OUTPUT);
		this.outputOpen = true;
	}

	/** Runs one line of input in the shell and applies its effects. */
	run(input: string): CommandResult {
		const { fs, cwd } = this.#env();
		const trimmed = input.trim();
		this.completions = [];
		if (trimmed && this.history.at(-1) !== trimmed) {
			this.history.push(trimmed);
			if (this.history.length > MAX_HISTORY) this.history.shift();
		}

		const result = runCommand(trimmed, {
			fs,
			cwd,
			history: this.history.slice(0, -1),
			coffee: this.coffee
		});

		switch (result.effect) {
			case 'clear':
				this.output = [];
				break;
			case 'help':
				this.helpVisible = true;
				break;
			case 'search':
				this.searchOpen = true;
				break;
			case 'refill':
				this.coffee = 100;
				break;
		}

		if (result.effect !== 'clear' && (trimmed || result.lines.length)) {
			this.print(trimmed, formatCwd(cwd), result.lines);
		}

		if (result.goto) {
			if (/^(https?:|mailto:)/.test(result.goto)) {
				window.open(result.goto, '_blank', 'noopener');
			} else {
				this.#navigate(result.goto);
			}
		}

		this.persist();
		return result;
	}

	complete(input: string): string {
		const { fs, cwd } = this.#env();
		const { value, options } = complete(input, {
			fs,
			cwd,
			history: this.history,
			coffee: this.coffee
		});
		this.completions = value === input ? options : [];
		return value;
	}
}

const KEY = Symbol('terminal-session');

export function setSession(session: TerminalSession) {
	return setContext(KEY, session);
}

export function getSession(): TerminalSession {
	return getContext<TerminalSession>(KEY);
}
