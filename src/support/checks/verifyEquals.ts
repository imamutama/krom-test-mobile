import getTextField from '../actions/getTextField';

/*
 * Verify that the text value of the given element matches the expected value.
 * @param {string} selector - The selector element.
 * @param {string} expectedValue - The expected value to compare with the actual value.
 */
export default async (selector: string, expectedValue: string) => {
	/**
	 * Retrieve the text value of the given element.
	 * @param {string} selector - The selector element.
	 * */
	const actualValue = await getTextField(selector);

	/**
	 * Verify that the actual value matches the expected value.
	 * @throws {Error} If the actual value does not match the expected value.
	 * */
	if (actualValue.replace(':', '') !== expectedValue) {
		throw new Error(
			`Expected value ${expectedValue}, but got ${actualValue}`,
		);
	}
};
