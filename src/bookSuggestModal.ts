import { App, SuggestModal } from 'obsidian';
import type { BookMetadata } from './types';
import { text } from './i18n';

export class BookSuggestModal extends SuggestModal<BookMetadata> {
	constructor(
		app: App,
		private books: BookMetadata[],
		private onChoose: (book: BookMetadata) => void,
	) {
		super(app);
		this.setPlaceholder(text('pickerPlaceholder'));
		this.emptyStateText = text('pickerEmpty');
		// YES24 Open API policy: show the source wherever book info is displayed.
		this.setInstructions([{ command: '', purpose: text('pickerSource') }]);
	}

	getSuggestions(query: string): BookMetadata[] {
		const q = query.trim().toLowerCase();
		if (!q) return this.books;
		return this.books.filter(book =>
			[book.title, book.author, book.publisher, book.isbn].some(v => v?.toLowerCase().includes(q)),
		);
	}

	renderSuggestion(book: BookMetadata, el: HTMLElement) {
		el.addClass('kbs-suggestion');
		if (book.cover) {
			el.createEl('img', { cls: 'kbs-cover', attr: { src: book.cover, alt: '', loading: 'lazy' } });
		} else {
			el.createDiv({ cls: 'kbs-cover kbs-cover-empty' });
		}

		const info = el.createDiv({ cls: 'kbs-info' });
		info.createDiv({ cls: 'kbs-title', text: book.title });

		// ISBN is not shown, but typing it in the filter box still finds the book.
		const form = text(book.isEbook ? 'ebook' : 'paperBook');
		const meta = [book.author, book.publisher, form, book.pubDate].filter(Boolean).join(' · ');
		if (meta) info.createDiv({ cls: 'kbs-meta', text: meta });
	}

	onChooseSuggestion(book: BookMetadata) {
		this.onChoose(book);
	}
}
