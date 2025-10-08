/*
 * Wait for the given number of milliseconds
 */
export default async (ms: number) => {
	// Wait for the given number of milliseconds
	await driver.pause(ms * 1000);
};
