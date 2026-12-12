/**
 * The terminal's shell. Commands are pure: they read a context and return
 * output lines plus optional effects, which `TerminalSession` applies.
 */
import { SITE } from '$lib/content/site';
import {
	contactLines,
	displayName,
	formatCwd,
	resolveNode,
	resolveSegments,
	lookup,
	ROUTES,
	type Cwd,
	type DirNode,
	type Line
} from './fs';

export interface CommandContext {
	fs: DirNode;
	cwd: Cwd;
	history: string[];
	coffee: number;
}

export type Effect = 'clear' | 'help' | 'search' | 'refill' | 'top';

export interface CommandResult {
	lines: Line[];
	/** Navigate here afterwards. Internal routes start with `/`. */
	goto?: string;
	effect?: Effect;
}

interface Command {
	name: string;
	summary: string;
	usage?: string;
	hidden?: boolean;
	run: (args: string[], ctx: CommandContext) => CommandResult;
}

const out = (...lines: (string | Line)[]): CommandResult => ({
	lines: lines.map((l) => (typeof l === 'string' ? { text: l } : l))
});

const err = (text: string): CommandResult => ({ lines: [{ text, tone: 'error' }] });

const nav = (path: string, label: string): CommandResult => ({
	lines: [{ text: `→ ${label}`, tone: 'muted' }],
	goto: path
});

function ls(args: string[], ctx: CommandContext): CommandResult {
	const target = args.find((a) => !a.startsWith('-')) ?? '.';
	const node = resolveNode(ctx.fs, ctx.cwd, target);
	if (!node) return err(`ls: cannot access '${target}': No such file or directory`);
	if (node.kind === 'file') return out({ text: displayName(node), href: node.href });
	if (node.pending) return out({ text: node.pending, tone: 'muted' });
	if (node.children.length === 0) return out({ text: '(empty)', tone: 'muted' });
	return {
		lines: node.children.map((c) => ({
			text: displayName(c),
			tone: c.kind === 'dir' ? 'accent' : c.kind === 'file' && c.executable ? 'warm' : 'fg',
			href: c.href
		}))
	};
}

function cat(args: string[], ctx: CommandContext, name = 'cat'): CommandResult {
	if (args.length === 0) return err(`${name}: missing file operand`);
	const lines: Line[] = [];
	for (const path of args) {
		const node = resolveNode(ctx.fs, ctx.cwd, path);
		if (!node) return err(`${name}: ${path}: No such file or directory`);
		if (node.kind === 'dir') return err(`${name}: ${path}: Is a directory`);
		lines.push(...node.read());
	}
	return { lines };
}

const COMMANDS: Command[] = [
	{
		name: 'help',
		summary: 'list commands and show the quick-start guide',
		run: () => ({
			lines: [
				{ text: 'commands', tone: 'accent' },
				...COMMANDS.filter((c) => !c.hidden).map((c) => ({
					text: `  ${(c.usage ?? c.name).padEnd(16)}${c.summary}`
				})),
				{
					text: 'keys: j/k items (lines in a post) · J/K sections · / search · : command · Esc back',
					tone: 'muted'
				}
			],
			effect: 'help'
		})
	},
	{ name: 'ls', usage: 'ls [path]', summary: 'list a directory', run: ls },
	{
		name: 'cd',
		usage: 'cd <dir>',
		summary: 'change directory (and view it)',
		run: (args, ctx) => {
			const target = args[0] ?? '~';
			const segments = resolveSegments(ctx.cwd, target);
			const node = segments && lookup(ctx.fs, segments);
			if (!node) return err(`cd: no such file or directory: ${target}`);
			if (node.kind !== 'dir') return err(`cd: not a directory: ${target}`);
			return { lines: [], goto: node.href };
		}
	},
	{ name: 'cat', usage: 'cat <file>', summary: 'print a file', run: (a, c) => cat(a, c) },
	{
		name: 'open',
		usage: 'open <path>',
		summary: 'open a file, post or project',
		run: (args, ctx) => {
			const target = args[0];
			if (!target) return err('open: missing operand');
			const node = resolveNode(ctx.fs, ctx.cwd, target);
			if (!node) return err(`open: ${target}: No such file or directory`);
			if (node.kind === 'file' && node.executable) return out(...node.read());
			if (!node.href) return err(`open: ${target}: nothing to open`);
			return nav(node.href, `opening ${displayName(node)}`);
		}
	},
	{
		name: 'pwd',
		summary: 'print working directory',
		run: (_, ctx) => out(`/home/visitor/${formatCwd(ctx.cwd).replace(/^~\/?/, '')}`)
	},
	{
		name: 'whoami',
		summary: 'who are you, really',
		run: () => out('visitor', { text: `(the site belongs to ${SITE.name})`, tone: 'muted' })
	},
	{ name: 'contact', summary: 'ways to say hello', run: () => out(...contactLines().slice(2)) },
	{
		name: 'history',
		summary: 'show previous commands',
		run: (_, ctx) =>
			ctx.history.length === 0
				? out({ text: 'no history yet', tone: 'muted' })
				: out(...ctx.history.map((h, i) => `${String(i + 1).padStart(4)}  ${h}`))
	},
	{
		name: 'search',
		usage: 'search',
		summary: 'fuzzy-find posts and projects (or press /)',
		run: () => ({ lines: [], effect: 'search' })
	},
	{ name: 'clear', summary: 'clear the output', run: () => ({ lines: [], effect: 'clear' }) },
	{
		name: 'coffee',
		summary: 'refill the coffee meter',
		run: (_, ctx) => ({
			lines: [
				{
					text: ctx.coffee >= 95 ? 'already full. pace yourself.' : 'brewing… ☕ done.',
					tone: 'warm'
				}
			],
			effect: 'refill'
		})
	},
	{ name: 'exit', summary: 'leave for the plain site', run: () => nav('/', 'logging out…') },
	{
		name: 'echo',
		summary: 'print text',
		hidden: true,
		run: (args) => out(args.join(' '))
	},
	{
		name: 'date',
		summary: 'print the date',
		hidden: true,
		run: () => out(new Date().toString())
	},
	{
		name: 'sudo',
		summary: '',
		hidden: true,
		run: () =>
			out({
				text: 'visitor is not in the sudoers file. This incident will be reported.',
				tone: 'error'
			})
	},
	{
		name: 'rm',
		summary: '',
		hidden: true,
		run: (args) =>
			args.includes('-rf') || args.includes('-fr')
				? out(
						{ text: 'removing everything…', tone: 'error' },
						{
							text: 'just kidding. this filesystem is read-only, and so is my sense of humor.',
							tone: 'muted'
						}
					)
				: err('rm: permission denied (it’s a read-only filesystem)')
	},
	{
		name: 'vim',
		summary: '',
		hidden: true,
		run: () => out({ text: 'you’re already in it. sort of. try j and k.', tone: 'muted' })
	},
	{
		name: 'emacs',
		summary: '',
		hidden: true,
		run: () => out({ text: 'a fine operating system. this is a website, though.', tone: 'muted' })
	},
	{ name: 'sh', summary: '', hidden: true, run: (args, ctx) => runFile(args[0], ctx) }
];

const ALIASES: Record<string, string> = {
	'?': 'help',
	':help': 'help',
	':h': 'help',
	':q': 'exit',
	':wq': 'exit',
	':q!': 'exit',
	ll: 'ls',
	dir: 'ls',
	less: 'cat',
	more: 'cat',
	cls: 'clear',
	nvim: 'vim'
};

const NAV_COMMANDS: Record<string, [string, string]> = {
	':home': [ROUTES.home, 'readme.md'],
	':top': [ROUTES.home, 'readme.md'],
	':writing': [ROUTES.writing, 'writing/'],
	':projects': [ROUTES.projects, 'projects/'],
	':now': [ROUTES.now, 'now.md']
};

function runFile(path: string | undefined, ctx: CommandContext): CommandResult {
	if (!path) return err('sh: missing file operand');
	const node = resolveNode(ctx.fs, ctx.cwd, path);
	if (!node) return err(`sh: ${path}: No such file or directory`);
	if (node.kind !== 'file' || !node.executable) return err(`sh: ${path}: Permission denied`);
	return out(...node.read().slice(2));
}

export function commandNames(): string[] {
	return [...COMMANDS.filter((c) => !c.hidden).map((c) => c.name), ...Object.keys(NAV_COMMANDS)];
}

/** Splits on whitespace, honouring simple single and double quotes. */
export function tokenize(input: string): string[] {
	return [...input.matchAll(/"([^"]*)"|'([^']*)'|(\S+)/g)].map((m) => m[1] ?? m[2] ?? m[3]);
}

function distance(a: string, b: string): number {
	const dp = Array.from({ length: b.length + 1 }, (_, i) => i);
	for (let i = 1; i <= a.length; i++) {
		let prev = dp[0];
		dp[0] = i;
		for (let j = 1; j <= b.length; j++) {
			const tmp = dp[j];
			dp[j] = Math.min(dp[j] + 1, dp[j - 1] + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1));
			prev = tmp;
		}
	}
	return dp[b.length];
}

export function suggest(name: string): string | undefined {
	let best: { name: string; d: number } | undefined;
	for (const candidate of commandNames()) {
		const d = distance(name, candidate);
		if (d <= 2 && (!best || d < best.d)) best = { name: candidate, d };
	}
	return best?.name;
}

export function run(input: string, ctx: CommandContext): CommandResult {
	const trimmed = input.trim();
	if (!trimmed) return { lines: [] };

	const [first, ...args] = tokenize(trimmed);

	const navTarget = NAV_COMMANDS[first];
	if (navTarget) return nav(navTarget[0], navTarget[1]);

	if (first.startsWith('./')) return runFile(first.slice(2), ctx);

	const name = ALIASES[first] ?? first;
	const command = COMMANDS.find((c) => c.name === name);
	if (command) return command.run(args, ctx);

	const hint = suggest(first);
	return {
		lines: [
			{ text: `command not found: ${first}`, tone: 'error' },
			{
				text: hint
					? `did you mean '${hint}'? (or type 'help')`
					: "type 'help' to see what I can do",
				tone: 'muted'
			}
		]
	};
}

export interface Completion {
	/** The new input value. */
	value: string;
	/** Candidates to show when the completion is ambiguous. */
	options: string[];
}

function commonPrefix(words: string[]): string {
	if (words.length === 0) return '';
	let prefix = words[0];
	for (const w of words) while (!w.startsWith(prefix)) prefix = prefix.slice(0, -1);
	return prefix;
}

/** Bash-style tab completion for the command name or the last path argument. */
export function complete(input: string, ctx: CommandContext): Completion {
	const endsWithSpace = /\s$/.test(input);
	const tokens = tokenize(input);
	if (tokens.length === 0) return { value: input, options: commandNames() };

	if (tokens.length === 1 && !endsWithSpace && !tokens[0].startsWith('./')) {
		const matches = commandNames().filter((n) => n.startsWith(tokens[0]));
		if (matches.length === 1) return { value: `${matches[0]} `, options: [] };
		return { value: commonPrefix(matches) || input, options: matches };
	}

	const partial = endsWithSpace ? '' : tokens[tokens.length - 1];
	const exec = partial.startsWith('./');
	const bare = exec ? partial.slice(2) : partial;
	const slash = bare.lastIndexOf('/');
	const dirPart = slash === -1 ? '' : bare.slice(0, slash + 1);
	const namePart = bare.slice(slash + 1);

	const dir = resolveNode(ctx.fs, ctx.cwd, dirPart || '.');
	if (!dir || dir.kind !== 'dir') return { value: input, options: [] };

	const names = dir.children
		.map((c) => (c.kind === 'dir' ? `${c.name}/` : c.name))
		.filter((n) => n.startsWith(namePart));
	const head = input.slice(0, input.length - partial.length);
	const prefix = exec ? './' : '';

	if (names.length === 1) {
		const done = names[0];
		return {
			value: `${head}${prefix}${dirPart}${done}${done.endsWith('/') ? '' : ' '}`,
			options: []
		};
	}
	const shared = commonPrefix(names);
	return {
		value: shared ? `${head}${prefix}${dirPart}${shared}` : input,
		options: names
	};
}
