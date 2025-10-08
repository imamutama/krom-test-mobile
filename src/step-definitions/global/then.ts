import verifyElementExist from '../../support/checks/verifyElementExist';
import verifyEquals from '../../support/checks/verifyEquals';
import { Then } from '@wdio/cucumber-framework';
import verifyTextExist from '../../support/checks/verifyTextExist';
import verifyTextRow from '../../support/checks/verifyTextRow';

/**
 * @step Step for verification element is exist and not exist
 */
Then(/^I check native "(.+)" this (exist|not exist)$/, verifyElementExist);

/**
 * @step Step for the verification element equals text expected
 */
Then(/^I check in field "(.+)" value equals "(.+)"$/, verifyEquals);

/**
 * @step Step for the verification text is exist
 */
Then(/^I check text in page "(.+)" this (exist|not exist)$/, verifyTextExist);

/**
 * @step Step for the verification text row datatable
 */
Then(/^I check text row value is (exist|not exist)$/, verifyTextRow);
