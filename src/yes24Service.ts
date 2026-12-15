import { requestUrl } from 'obsidian';
import type { BookMetadata } from './types';

// YES24 Open API. Docs: https://github.com/yes24-AX/yes24-openapi-samples/blob/main/docs/api-reference.md
const searchUrl = 'https://apis.yes24.com/v1/goods/itemList';
const PAGE_SIZE = 100; // API maximum; 101 is rejected with PARAM_006

// Only the fields this plugin reads (detail=Y).
interface Yes24Item {
	title?: string;
	subTitle?: string;
	author?: string;
	publisher?: string;
	isbn13?: string;
	publishDate?: string;
	pages?: number | null;
	cover?: string;
	goodsType?: string;
	goodsSortNm?: string;
	link?: string;
}

interface Yes24Response {
	success?: boolean;
	errorCode?: string | null;
	data?: { items?: Yes24Item[] } | null;
}

// Korean books and e-books only: foreign books, music, DVDs and goods are left out.
const BOOK_TYPES = new Set(['도서', '만화', '전집', 'ebook']);

const clean = (value?: string | null) => value?.replace(/\s+/g, ' ').trim() ?? '';

// "20140519" -> "2014-05-19"
const toPubDate = (raw?: string) => {
	const value = clean(raw);
	if (!value) return undefined;
	const match = /^(\d{4})(\d{2})(\d{2})$/.exec(value);
	return match ? `${match[1]}-${match[2]}-${match[3]}` : value;
};

const toBook = (item: Yes24Item): BookMetadata | null => {
	const title = clean(item.title);
	const isbn = clean(item.isbn13);
	const goodsType = clean(item.goodsType).toLowerCase();
	// Sets have no ISBN13.
	if (!title || !isbn || !BOOK_TYPES.has(goodsType)) return null;
	// "국내도서-소설/시/희곡" -> ["국내도서", "소설/시/희곡"]
	const categoryPath = clean(item.goodsSortNm)
		.split('-')
		.map(part => part.trim())
		.filter(Boolean);
	// Audiobooks are listed as e-books with an "오디오북" category ("ebook-오디오북").
	if (categoryPath.includes('오디오북')) return null;
	return {
		title,
		subTitle: clean(item.subTitle) || undefined,
		author: clean(item.author) || undefined,
		publisher: clean(item.publisher) || undefined,
		pubDate: toPubDate(item.publishDate),
		isbn,
		cover: clean(item.cover) || undefined,
		pages: item.pages && item.pages > 0 ? item.pages : undefined,
		category: categoryPath[1],
		categoryPath: categoryPath.length ? categoryPath : undefined,
		link: clean(item.link) || undefined,
		isEbook: goodsType === 'ebook',
	};
};

const withoutSpaces = (value: string) => value.replace(/\s/g, '');

/** A note name as a search query, without bracketed parts: "해리 포터 (1) 마법사의 돌 [개정판]" -> "해리 포터 마법사의 돌". */
export const toSearchQuery = (noteName: string): string =>
	clean(noteName.replace(/\([^)]*\)/g, '').replace(/\[[^\]]*]/g, ''));

/**
 * Orders books by how closely the title matches the query, ignoring spaces:
 * exact, then starts with, then contains, then the rest. Keeps YES24's relevance order within each group.
 */
const rankByTitle = (books: BookMetadata[], query: string): BookMetadata[] => {
	const q = withoutSpaces(query);
	const rank = (book: BookMetadata) => {
		const t = withoutSpaces(book.title);
		return t === q ? 0 : t.startsWith(q) ? 1 : t.includes(q) ? 2 : 3;
	};
	return books
		.map((book, index) => ({ book, index }))
		.sort((a, b) => rank(a.book) - rank(b.book) || a.index - b.index)
		.map(({ book }) => book);
};

export type SearchError = 'invalidKey' | 'rateLimited' | 'failed';

export type SearchResult = { ok: true; books: BookMetadata[] } | { ok: false; error: SearchError };

/** Searches YES24 by title. `books` is empty when nothing matches. Shows no notices; the caller reports errors. */
export const searchBooks = async (title: string, apiKey: string): Promise<SearchResult> => {
	try {
		const query = clean(title);
		// A title that was only brackets is empty here; YES24 rejects an empty query (400 PARAM_003).
		if (!query) return { ok: true, books: [] };
		const params = new URLSearchParams({ query, sort: 'RELATION', pageSize: String(PAGE_SIZE), detail: 'Y' });
		const response = await requestUrl({
			url: `${searchUrl}?${params.toString()}`,
			headers: { 'X-Api-Key': apiKey },
			throw: false,
		});
		// Check the status before reading the body: an error body may not be JSON.
		if (response.status === 401) return { ok: false, error: 'invalidKey' };
		if (response.status === 429) return { ok: false, error: 'rateLimited' };

		const data = response.json as Yes24Response;
		if (response.status === 404 && data?.errorCode === 'SEARCH_001') return { ok: true, books: [] };
		if (response.status !== 200 || !data?.success) return { ok: false, error: 'failed' };

		const books = (data.data?.items ?? []).map(toBook).filter((book): book is BookMetadata => book !== null);
		return { ok: true, books: rankByTitle(books, query) };
	} catch {
		return { ok: false, error: 'failed' };
	}
};
