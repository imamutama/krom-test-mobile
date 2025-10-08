import { jsonObject } from '../../../src/helpers/read.caps';
import config from './wdio.shared.local.appium.conf';
const path = require('path');
// ============
// Specs
// ============
config.specs = [path.resolve('test/features/**/*.feature')];

// ============
// Capabilities
// ============
config.capabilities = [jsonObject];

exports.config = config;
