/** Reading fields the user can switch on or off. Their values are fixed; see bookFrontmatter. */
export const READING_FIELDS = ['myRate', 'status', 'startReadDate', 'finishReadDate'] as const;
export type ReadingField = (typeof READING_FIELDS)[number];

export interface CustomField {
	key: string;
	value: string;
}

export interface Settings {
	/** Name of the secret in Obsidian's secret storage that holds the YES24 API key. */
	apiKeySecret: string;
	readingFields: Record<ReadingField, boolean>;
	/** On: the subtitle goes in `subTitle`. Off: it is joined to the title ("제목 - 부제목"). */
	splitSubtitle: boolean;
	/** Uses YES24's larger cover image, which its API docs do not mention. */
	highQualityCover: boolean;
	customFields: CustomField[];
}

export const DEFAULT_SETTINGS: Settings = {
	apiKeySecret: '',
	readingFields: { myRate: true, status: true, startReadDate: true, finishReadDate: false },
	splitSubtitle: true,
	highQualityCover: false,
	customFields: [],
};

/** Saved settings on top of the defaults, so a setting added in a later version gets its default. */
export const withDefaults = (saved: Partial<Settings> | null): Settings => ({
	...DEFAULT_SETTINGS,
	...saved,
	readingFields: { ...DEFAULT_SETTINGS.readingFields, ...saved?.readingFields },
	customFields: saved?.customFields ?? [],
});
