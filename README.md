## Preconditions:

To run the automation test, you need to install:

-   Java JDK (Java SE 11)
-   NodeJS and NPM
-   Android SDK and Android Emulator
-   Appium 2.0 version
-   UiAutomator2 `appium driver install uiautomator2`

## How to run the test

1. Move to the project path from your terminal and execute the following command to install any packages needed: `npm install`
2. Run the Android Emulator
3. Making the app available. Move the .apk file into the directory `/apk`. Edit the absolute local path for the .apk file
4. Running tests: `npm run mobile.app.test` to run all test scenario or `npm run mobile.test @your-tagged-scenario` to run tagged scenario only
