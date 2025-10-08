import Gestures from "../../helpers/gestures";

/*
 * Swipe the screen to the left or right or up or down
 * @param type Swipe the screen to the left or right or up or down
 */
export default async (type: 'up' | 'down' | 'right' | 'refresh') => {
	// Select the element based on the type and selector
	let x, y, startY, endY, startX, endX;
	// Perform the click action on the element
	try {
		// await pause(1);
		const { width, height } = await driver.getWindowRect();

		switch (type) {
			case 'up':
				x = width * 0.5;
				startY = height * 0.7;
				endY = height * 0.4;
				break;
			case 'down':
				x = width * 0.5;
				startY = height * 0.2;
				endY = height * 0.8;
				break;
			case 'right':
				y = height * 0.5;
				startX = width * 0.8;
				endX = 50;
				await Gestures.executeGesture({
					from: { x: startX, y },
					to: { x: endX, y },
				});
				return;
			case 'refresh':
				x = width * 0.5;
				startY = height * 0.2;
				endY = height * 0.6;
				break;
			default:
				return;
		}
		await Gestures.executeGesture({
			from: { x, y: startY },
			to: { x, y: endY },
		});
	} catch (error: Error | any) {
		reportError({ message: error.message });
	}
};
