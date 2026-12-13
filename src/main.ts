import { Notice, Plugin } from 'obsidian';
import { BookSuggestModal } from './bookSuggestModal';
import { text, type MessageKey } from './i18n';
import { fillNote, type FillResult } from './note';
import { type Settings, withDefaults } from './settings';
import { KoreanBookSearchSettingTab } from './settingTab';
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
			callback: () => void this.fillActiveNote(),
		});
		this.addSettingTab(new KoreanBookSearchSettingTab(this.app, this));
	}

	async saveSettings() {
		await this.saveData(this.settings);
	}

	/** Searches YES24 for the active note's title and fills the note with the book the user picks. */
	private async fillActiveNote() {
		const file = this.app.workspace.getActiveFile();
		if (!file || file.extension !== 'md') {
			new Notice(text('openNote'));
			return;
		}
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
		new BookSuggestModal(this.app, result.books, book => {
			void fillNote(this.app, file, book, this.settings).then(outcome => {
				new Notice(text(fillResultMessage[outcome]));
			});
		}).open();
	}
}
