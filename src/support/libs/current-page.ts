import { data } from '../../helpers/data';
import { pages } from '../../pages/pages';

/**
 * @param {String} pageName Set the name for the current page
 * @throws {Error} If the page is not defined in the "pages.ts" file
 */
export default (pageName: string) => {
	if (!(pageName in pages)) {
		throw new Error(`page "${pageName}" is not define in "pages.ts" file!`);
	}
	data.currentPage = pageName;
};

/**
 * Get the name of the current page
 * @returns {string} The name of the current page
 */
export const getCurrentPage = () => {
	if (!data.currentPage) {
		throw new Error('Current page is not defined!');
	}
	if (!pages[data.currentPage]) {
		throw new Error(
			`Page "${data.currentPage}" is not defined in "pages.ts" file!`,
		);
	}
	return pages[data.currentPage];
};


