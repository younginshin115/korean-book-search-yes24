// Shared types, kept out of main.ts so other modules don't import from the plugin entry point.

/** One book from a search, already cleaned up: empty values are left undefined. */
export interface BookMetadata {
	title: string;
	subTitle?: string;
	author?: string;
	publisher?: string;
	pubDate?: string;
	isbn?: string;
	cover?: string;
	pages?: number;
	category?: string;
	// Category path, e.g. ["국내도서", "소설/시/희곡"].
	categoryPath?: string[];
	// Product page on YES24.
	link?: string;
	// Tells paper books and e-books apart in the result list; not written to frontmatter.
	isEbook: boolean;
}
