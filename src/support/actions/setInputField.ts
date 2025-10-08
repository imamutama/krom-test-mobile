import waitForDisplayed from '../checks/waitForDisplayed';
import { getCurrentPage } from '../libs/current-page';

/*
 * Set the value of the input field
 * @param value - The value to set
 */
export default async (value: string, selector: any) => {
	// Select the element based on the type and selector
	await waitForDisplayed(selector);
	// Set the value of the input field
	await $(getCurrentPage()[selector])
		.setValue(value)
		.catch(() => {
			throw new Error(
				`Action 'setInputField' failed. Locator '${selector}'`,
			);
		});
};
