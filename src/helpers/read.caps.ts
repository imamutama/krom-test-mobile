const path = require('path');
const fs = require('fs');
// ===================
// Capabilities PATH
// ===================
const pathCaps = fs.readFileSync(
	path.resolve('test/resources/json/caps-android.json'),
);

// ===================
// Capabilities JSON
// ===================
export const jsonObject = JSON.parse(pathCaps);
