import { getCurrentPage } from '../libs/current-page';

/*
 * Checks if the element with the given type and selector exists or not.
 * @param type - The type of the element (text, native, or flutter).
 * @param method - The method to check (exist or not exist).
 */
export default async (selector: string, method: 'exist' | 'not exist') => {
	// Select the element based on the type and selector
	const element = $(getCurrentPage()[selector]);
	// Perform the expectation based on the method
	const expectation =
		method === 'exist'
			? expect(element).toExist() // Expect the element to exist
			: expect(element).not.toExist(); // Expect the element not to exist

	try {
		await expectation;
	} catch {
		throw new Error(
			`Expectation '${method}' failed. Locator '${selector}'`,
		);
	}
};
