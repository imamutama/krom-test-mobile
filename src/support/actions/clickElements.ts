import waitForDisplayed from '../checks/waitForDisplayed';
import { getCurrentPage } from '../libs/current-page';
/*
 * Perform an click action on the given element
 * @param  {String}   selector Element selector
 */
export default async (selector: string) => {
	// Select the element based on the type and selector
	await waitForDisplayed(selector);
	// Perform the click action on the element
	const element = $(getCurrentPage()[selector]);
	if (!element) {
		throw new Error(
			`Element with selector '${selector}' is null or undefined.`,
		);
	}
	await element.click();
};
