export type ConsoleErrorRule = {
  message: string | RegExp;
  url?: string | RegExp;
  reason: string;
};

/**
 * Browser errors that are not bugs.
 * An error expected in one test only goes into that test: `test.use({ ignoredConsoleErrors: [...] })`.
 */
export const knownConsoleErrors: ConsoleErrorRule[] = [
  {
    message: 'status of 404',
    url: /\/favicon\.ico$/,
    reason: 'LMS has no favicon; the browser requests it on every page',
  },
];
