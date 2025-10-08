/*
 * Checks if the element with the given type and selector exists or not.
 */
export default async (text: string, method: 'exist' | 'not exist') => {
	// Select the element based on the type and selector
	const elementText = $(`//*[contains(@text,"${text}")]`);
	// Perform the expectation based on the method
	const expectation =
		method === 'exist'
			? expect(elementText).toExist() // Expect the element to exist
			: expect(elementText).not.toExist(); // Expect the element not to exist

	try {
		await expectation;
	} catch {
		throw new Error(
			`Expectation '${method}' failed. Locator '${elementText}'`,
		);
	}
};
