import { When } from '@wdio/cucumber-framework';
import clickElements from '../../support/actions/clickElements';
import setInputField from '../../support/actions/setInputField';
import pause from '../../support/actions/pause';
import swipe from '../../support/actions/swipe';

/**
 * @step Step for click the button
 */
When(/^I click button native "(.+)"$/, clickElements);

/**
 * @step Step for set input value
 */
When(/^I set value "(.+)" in field "(.+)"$/, setInputField);

/**
 * @step Step for waiting or pause
 */
When(/^I waiting loding for "(.+)" seconds$/, pause);
/**
 * @step Step for the swipe gesture
 */
When(/^I swipe (up|down|right|refresh) on page$/, swipe);
