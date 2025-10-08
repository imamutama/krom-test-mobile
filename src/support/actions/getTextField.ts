import waitForDisplayed from '../checks/waitForDisplayed';
import { getCurrentPage } from '../libs/current-page';

/**
 * Get the text value of the specified element.
 *
 * @param  {any}  selector Element selector
 * @returns {Promise<string>} The text value of the element
 */
export default async (selector: any): Promise<string> => {
	/**
	 * Waits for the specified element to be visible and then retrieves its text
	 * value.
	 *
	 * @param  {any}  selector Element selector
	 * @returns {Promise<string>} The text value of the element
	 */
	await waitForDisplayed(selector);

	/**
	 * Retrieves the text value of the element. The element is expected to be
	 * visible.
	 */
	const text = await $(
		getCurrentPage()[selector],
	).getText();

	return text;
};
