import { getLanguage } from 'obsidian';

// Korean is the source text; English must have the same keys (a missing key fails the build).
const ko = {
	pickerPlaceholder: '결과 내 검색 (제목, 저자, 출판사, ISBN)',
	pickerEmpty: '일치하는 결과가 없습니다.',
	pickerSource: '출처: 예스24',
	paperBook: '종이책',
	ebook: '전자책',
};

export type MessageKey = keyof typeof ko;

const en: Record<MessageKey, string> = {
	pickerPlaceholder: 'Filter results (title, author, publisher, ISBN)',
	pickerEmpty: 'No matching results.',
	pickerSource: 'Source: YES24',
	paperBook: 'Paper',
	ebook: 'E-book',
};

/** UI text in Obsidian's language: Korean when Obsidian is set to Korean, English for every other language. */
export const text = (key: MessageKey): string => (getLanguage() === 'ko' ? ko : en)[key];
