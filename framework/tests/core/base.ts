import { test as base } from '@playwright/test';

type MyFixtures = {
    todoItem: string;
};

export const test = base.extend<MyFixtures>({
    todoItem: async ({ }, use) => {
        // setup
        const item = `Task-${Date.now()}`;
        console.log('Creating', item);

        await use(item); // test runs here

        // teardown
        console.log('Cleaning up', item);
    },
});

export { expect } from '@playwright/test';