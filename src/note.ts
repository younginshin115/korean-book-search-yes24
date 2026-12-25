import { App, normalizePath, TFile } from 'obsidian';
import { bookFrontmatter, noteTitle } from './frontmatter';
import type { Settings } from './settings';
import type { BookMetadata } from './types';

export type FillResult = 'done' | 'writeFailed' | 'renameFailed';

/** Writes the book into the note's frontmatter, then renames the note to the book's title. */
export const fillNote = async (app: App, file: TFile, book: BookMetadata, settings: Settings): Promise<FillResult> => {
	const fields = bookFrontmatter(book, settings, today());
	try {
		await app.fileManager.processFrontMatter(file, (frontmatter: Record<string, unknown>) => {
			Object.assign(frontmatter, fields);
		});
	} catch {
		// processFrontMatter throws when the note's existing frontmatter is not valid YAML.
		return 'writeFailed';
	}

	try {
		const folder = file.parent?.path ?? '/';
		const wanted = normalizePath(`${folder}/${safeFileName(noteTitle(book, settings.splitSubtitle))}.md`);
		const path = freePath(file, wanted);
		// renameFile, unlike vault.rename, updates links to the note.
		if (path !== file.path) await app.fileManager.renameFile(file, path);
		return 'done';
	} catch {
		return 'renameFailed';
	}
};

/** `path`, or "name 1.md", "name 2.md"… when another note already has that name (e.g. a second 데미안). */
const freePath = (file: TFile, path: string): string => {
	// The note stays in its folder, so only that folder's entries can clash.
	// Ignores case: on macOS and Windows "Clean Code.md" and "clean code.md" are the same file.
	const taken = new Set(
		(file.parent?.children ?? []).filter(other => other !== file).map(other => other.path.toLowerCase()),
	);
	if (!taken.has(path.toLowerCase())) return path;
	const base = path.slice(0, -'.md'.length);
	let n = 1;
	while (taken.has(`${base} ${n}.md`.toLowerCase())) n++;
	return `${base} ${n}.md`;
};

/**
 * Replaces characters that file names cannot contain on some platforms, and ones that break [[links]] (# heading, ^ block, [ ]).
 * Drops leading dots, since Obsidian hides files whose names start with one (".NET 입문" -> "NET 입문").
 */
const safeFileName = (title: string): string =>
	title
		.replace(/[\\/:*?"<>|#^[\]]/g, '_')
		.replace(/^[.\s]+/, '') || '_';

/** Today's date on this device, as YYYY-MM-DD. */
const today = (): string => {
	const now = new Date();
	const pad = (n: number) => String(n).padStart(2, '0');
	return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
};
