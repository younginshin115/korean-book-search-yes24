import type { Settings } from './settings';
import type { BookMetadata } from './types';

/** The title used for both the `title` field and the note name: "데미안", or "데미안 - 부제목" when the subtitle is not split. */
export const noteTitle = (book: BookMetadata, splitSubtitle: boolean): string =>
	splitSubtitle || !book.subTitle ? book.title : `${book.title} - ${book.subTitle}`;

/**
 * The frontmatter fields to set for the chosen book. The keys match the original Korean Book Search plugin.
 * A field the book has no value for is left out, so an existing value is not replaced with a blank.
 * `today` (YYYY-MM-DD) fills the reading-date fields.
 */
export const bookFrontmatter = (book: BookMetadata, settings: Settings, today: string): Record<string, unknown> => {
	const fields: Record<string, unknown> = {};
	// One tag per category level: "국내도서-소설/시/희곡" -> 국내도서, 소설/시/희곡
	if (book.categoryPath) fields.tags = book.categoryPath.map(removeSpaces);
	fields.title = noteTitle(book, settings.splitSubtitle);
	if (settings.splitSubtitle && book.subTitle) fields.subTitle = book.subTitle;
	if (book.author) fields.author = book.author;
	if (book.publisher) fields.publisher = book.publisher;
	if (book.pages !== undefined) fields.pages = book.pages;
	if (book.pubDate) fields.pubDate = book.pubDate;
	if (book.isbn) fields.isbn = book.isbn;
	if (book.cover) fields.cover = settings.highQualityCover ? largeCover(book.cover) : book.cover;
	if (book.category) fields.category = removeSpaces(book.category);
	// The YES24 terms ask for a link to the product page.
	if (book.link) fields.yes24Link = book.link;

	const reading = settings.readingFields;
	if (reading.myRate) fields.myRate = 0;
	if (reading.status) fields.status = '읽는 중';
	if (reading.startReadDate) fields.startReadDate = today;
	if (reading.finishReadDate) fields.finishReadDate = today;

	for (const { key, value } of settings.customFields) {
		if (key.trim()) fields[key.trim()] = value;
	}
	return fields;
};

// "IT 모바일" -> "IT모바일"; tags cannot contain spaces.
const removeSpaces = (value: string): string => value.replace(/\s/g, '');

// YES24 cover URLs end in a size: /L is 275×400, /XL is 827×1200.
const largeCover = (cover: string): string => cover.replace(/\/L$/, '/XL');
