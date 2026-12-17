import { Notice, Plugin, type TFile } from 'obsidian';
import { BookSuggestModal } from './bookSuggestModal';
import { text, type MessageKey } from './i18n';
import { fillNote, type FillResult } from './note';
import { type Settings, withDefaults } from './settings';
import { KoreanBookSearchSettingTab } from './settingTab';
import type { BookMetadata } from './types';
import { searchBooks, toSearchQuery, type SearchError } from './yes24Service';

const searchErrorMessage: Record<SearchError, MessageKey> = {
	invalidKey: 'invalidKey',
	rateLimited: 'rateLimited',
	failed: 'searchFailed',
};

const fillResultMessage: Record<FillResult, MessageKey> = {
	done: 'done',
	writeFailed: 'writeFailed',
	renameFailed: 'renameFailed',
};

export default class KoreanBookSearchPlugin extends Plugin {
	settings!: Settings;

	async onload() {
		this.settings = withDefaults((await this.loadData()) as Partial<Settings> | null);

		this.addRibbonIcon('book-open', text('fillCommand'), () => void this.fillActiveNote());
		this.addCommand({
			id: 'update-frontmatter',
			name: text('fillCommand'),
			// Listed in the command palette only while a Markdown note is active.
			checkCallback: checking => {
				const file = this.activeNote();
				if (!file) return false;
				if (!checking) void this.findBook(file);
				return true;
			},
		});
		this.addSettingTab(new KoreanBookSearchSettingTab(this.app, this));
	}

	async saveSettings() {
		await this.saveData(this.settings);
	}

	private activeNote(): TFile | null {
		const file = this.app.workspace.getActiveFile();
		return file?.extension === 'md' ? file : null;
	}

	/** For the ribbon icon, which is always shown: says so when no Markdown note is active. */
	private async fillActiveNote() {
		const file = this.activeNote();
		if (!file) {
			new Notice(text('openNote'));
			return;
		}
		await this.findBook(file);
	}

	/** Searches YES24 for the note's title and lets the user pick the book; fillWith then fills the note. */
	private async findBook(file: TFile) {
		const { apiKeySecret } = this.settings;
		const apiKey = apiKeySecret ? this.app.secretStorage.getSecret(apiKeySecret) : null;
		if (!apiKey) {
			new Notice(text('apiKeyMissing'));
			return;
		}

		const result = await searchBooks(toSearchQuery(file.basename), apiKey);
		if (!result.ok) {
			new Notice(text(searchErrorMessage[result.error]));
			return;
		}
		if (result.books.length === 0) {
			new Notice(text('noResults'));
			return;
		}
		new BookSuggestModal(this.app, result.books, book => void this.fillWith(file, book)).open();
	}

	/** Fills the note with the picked book and reports how it went. */
	private async fillWith(file: TFile, book: BookMetadata) {
		const outcome = await fillNote(this.app, file, book, this.settings);
		new Notice(text(fillResultMessage[outcome]));
	}
}
