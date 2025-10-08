import { getCurrentPage } from '../libs/current-page';

/*
 * Wait for the element with the given type and selector to be displayed.
 * @param type - The type of the element (text, native, or flutter).
 * @param method - The method to check (exist or not exist).
 */
export default async (selector: any) => {
	// Select the element based on the type and selector
	const element: any = $(getCurrentPage()[selector]);

	await driver.waitUntil(
		async function () {
			return await element.isDisplayed();
		},
		{
			timeout: 10 * 1000,
			timeoutMsg:
				'is element ' +
				getCurrentPage()[selector] +
				' cannot found this selector',
		},
	);
};
