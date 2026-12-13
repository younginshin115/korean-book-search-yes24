import { App, PluginSettingTab, type SettingDefinitionItem } from 'obsidian';
import type KoreanBookSearchPlugin from './main';
import { text, type MessageKey } from './i18n';
import { READING_FIELDS, type ReadingField } from './settings';

const API_KEY_PAGE = 'https://developers.yes24.com/docs/apikey';

const readingFieldDesc: Record<ReadingField, MessageKey> = {
	myRate: 'myRateDesc',
	status: 'statusDesc',
	startReadDate: 'startReadDateDesc',
	finishReadDate: 'finishReadDateDesc',
};

export class KoreanBookSearchSettingTab extends PluginSettingTab {
	constructor(
		app: App,
		private plugin: KoreanBookSearchPlugin,
	) {
		super(app, plugin);
	}

	getSettingDefinitions(): SettingDefinitionItem[] {
		const settings = this.plugin.settings;
		return [
			{
				name: text('apiKeyName'),
				desc: createFragment(desc => {
					desc.appendText(text('apiKeyDesc') + ' ');
					desc.createEl('a', { text: text('apiKeyLink'), href: API_KEY_PAGE });
				}),
				// Stores the name of a secret in Obsidian's secret storage, not the key itself.
				control: { type: 'secret', key: 'apiKeySecret' },
			},
			{
				type: 'group',
				heading: text('readingHeading'),
				items: READING_FIELDS.map(field => ({
					name: field,
					desc: text(readingFieldDesc[field]),
					control: { type: 'toggle', key: `readingFields.${field}` },
				})),
			},
			{
				type: 'group',
				heading: text('bookHeading'),
				items: [
					{
						name: text('splitSubtitleName'),
						desc: text('splitSubtitleDesc'),
						control: { type: 'toggle', key: 'splitSubtitle' },
					},
					{
						name: text('highQualityCoverName'),
						desc: text('highQualityCoverDesc'),
						control: { type: 'toggle', key: 'highQualityCover' },
					},
				],
			},
			{
				type: 'list',
				heading: text('customHeading'),
				emptyState: text('customEmpty'),
				addItem: {
					name: text('customAdd'),
					action: () => {
						settings.customFields.push({ key: '', value: '' });
						void this.plugin.saveSettings();
						this.update();
					},
				},
				onDelete: index => {
					settings.customFields.splice(index, 1);
					void this.plugin.saveSettings();
					this.update();
				},
				items: settings.customFields.map((field, index) => ({
					name: '',
					id: `custom-${index}`,
					searchable: false,
					render: setting => {
						setting
							.addText(input =>
								input
									.setPlaceholder(text('customKeyPlaceholder'))
									.setValue(field.key)
									.onChange(value => {
										field.key = value;
										void this.plugin.saveSettings();
									}),
							)
							.addText(input =>
								input
									.setPlaceholder(text('customValuePlaceholder'))
									.setValue(field.value)
									.onChange(value => {
										field.value = value;
										void this.plugin.saveSettings();
									}),
							);
					},
				})),
			},
		];
	}

	// Control keys may name a nested setting ("readingFields.myRate"), so read and write by path.
	getControlValue(key: string): unknown {
		let value: unknown = this.plugin.settings;
		for (const part of key.split('.')) value = (value as Record<string, unknown> | undefined)?.[part];
		return value;
	}

	async setControlValue(key: string, value: unknown): Promise<void> {
		const parts = key.split('.');
		const last = parts.pop() as string;
		let target = this.plugin.settings as unknown as Record<string, unknown>;
		for (const part of parts) target = target[part] as Record<string, unknown>;
		target[last] = value;
		await this.plugin.saveSettings();
	}
}
