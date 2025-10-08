import verifyTextExist from './verifyTextExist';

/*
 * @step Step for verification element is exist and not exist
 */
export default async (method: 'exist' | 'not exist', table: any) => {
	// Get the first row of the data table
	const dataTable = table.rows()[0];
	// Loop through each row in the data table
	try {
		for (const row of dataTable) {
			await verifyTextExist(row, method);
		}
	} catch {
		throw new Error('Row for datatable null or undefined');
	}
};
