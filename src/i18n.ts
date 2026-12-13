import { getLanguage } from 'obsidian';

// Korean is the source text; English must have the same keys (a missing key fails the build).
const ko = {
	fillCommand: '책 정보 채우기',
	openNote: '책 제목으로 된 마크다운 노트를 연 뒤 실행해 주세요.',
	apiKeyMissing: 'API 키가 없습니다. 설정에서 예스24 API 키를 넣어 주세요.',
	invalidKey: 'API 키가 올바르지 않습니다. 설정에서 예스24 API 키를 확인해 주세요.',
	rateLimited: '예스24 API 호출 한도를 넘었습니다. 잠시 뒤 다시 해 보세요.',
	searchFailed: '책을 검색하지 못했습니다. 잠시 뒤 다시 해 보세요.',
	noResults: '이 제목으로 찾은 책이 없습니다.',
	done: '책 정보를 넣었습니다.',
	writeFailed: '프론트매터를 쓰지 못했습니다. 노트의 기존 프론트매터 형식을 확인해 주세요.',
	renameFailed: '책 정보는 넣었지만 노트 이름을 바꾸지 못했습니다.',
	pickerPlaceholder: '결과 내 검색 (제목, 저자, 출판사, ISBN)',
	pickerEmpty: '일치하는 결과가 없습니다.',
	pickerSource: '출처: 예스24',
	paperBook: '종이책',
	ebook: '전자책',
};

export type MessageKey = keyof typeof ko;

const en: Record<MessageKey, string> = {
	fillCommand: 'Fill in book info',
	openNote: 'Open a Markdown note named after the book, then try again.',
	apiKeyMissing: 'No API key. Add your YES24 API key in settings.',
	invalidKey: 'Invalid API key. Check your YES24 API key in settings.',
	rateLimited: 'YES24 API rate limit reached. Try again later.',
	searchFailed: 'Could not search YES24. Try again later.',
	noResults: 'No books found for this title.',
	done: 'Book info added.',
	writeFailed: "Could not write the frontmatter. Check the note's existing frontmatter for broken formatting.",
	renameFailed: 'Book info added, but the note could not be renamed.',
	pickerPlaceholder: 'Filter results (title, author, publisher, ISBN)',
	pickerEmpty: 'No matching results.',
	pickerSource: 'Source: YES24',
	paperBook: 'Paper',
	ebook: 'E-book',
};

/** UI text in Obsidian's language: Korean when Obsidian is set to Korean, English for every other language. */
export const text = (key: MessageKey): string => (getLanguage() === 'ko' ? ko : en)[key];
