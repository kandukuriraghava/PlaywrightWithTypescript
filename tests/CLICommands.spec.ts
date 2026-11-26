import {test,expect} from '@playwright/test'

//run all tests under test dir - npx playwright test
//Run specific spec fils under test1 folder of test dir - mpx playwright test tests/test1/*
//Run specific Spec file   - npx playwright test Assertions.spec.ts
//Run specific test        - npx playwright test -g 'test title'
//Run Headed mode     - mention playwright.comfig.ts headless :false
                        // mpx playwright test Assertions.spec.ts  --headed
//Run test in debug mode   - npx playwright test -g "test title"  --debug
//Run on specific browser npx playwright test --project=chromium
                            //npx playwright test --project=webkit
                            //npx playwright test --project=firefox
//Trace Viewr Enabled    npx playwright test --trace = on
//Show Report            npx playwright show-report

