import { test as base, type ConsoleMessage, type Page } from '@playwright/test';
import { env } from '@config/env';
import { knownConsoleErrors, type ConsoleErrorRule } from '@data/consoleErrors';

type ConsoleOptions = {
  failOnConsoleErrors: typeof env.FAIL_ON_CONSOLE_ERRORS;
  ignoredConsoleErrors: ConsoleErrorRule[];
};

type BrowserError = { text: string; thirdParty: boolean };

function matches(pattern: string | RegExp, value: string): boolean {
  if (typeof pattern === 'string') return value.includes(pattern);
  pattern.lastIndex = 0;
  return pattern.test(value);
}

function isIgnored(rules: ConsoleErrorRule[], message: string, source: string): boolean {
  return rules.some(
    (rule) => matches(rule.message, message) && (!rule.url || matches(rule.url, source)),
  );
}

function isThirdParty(source: string, appOrigin: string | undefined): boolean {
  if (!appOrigin) return false;
  try {
    const { protocol, origin } = new URL(source);
    return (protocol === 'http:' || protocol === 'https:') && origin !== appOrigin;
  } catch {
    return false;
  }
}

function stackSource(error: Error): string | undefined {
  const header = `${error.name}: ${error.message}`;
  const frames = error.stack?.startsWith(header) ? error.stack.slice(header.length) : error.stack;
  return frames?.match(/https?:\/\/[^\s)]+/)?.[0];
}

export const test = base.extend<ConsoleOptions>({
  failOnConsoleErrors: [env.FAIL_ON_CONSOLE_ERRORS, { option: true }],
  ignoredConsoleErrors: [[], { option: true }],

  context: async (
    { context, baseURL, failOnConsoleErrors, ignoredConsoleErrors },
    use,
    testInfo,
  ) => {
    const rules = [...knownConsoleErrors, ...ignoredConsoleErrors];
    const appOrigin = baseURL ? new URL(baseURL).origin : undefined;
    const errors: BrowserError[] = [];
    let listening = true;

    const watch = (page: Page) => {
      const record = (type: string, message: string, source: string) => {
        if (!listening || isIgnored(rules, message, source)) return;
        const thirdParty = isThirdParty(source, appOrigin);
        const tag = thirdParty ? `${type}, third-party` : type;
        errors.push({
          text: `[${tag}] ${message}\n  page: ${page.url()}\n  source: ${source}`,
          thirdParty,
        });
      };
      page.on('console', (message: ConsoleMessage) => {
        if (message.type() === 'error')
          record('console.error', message.text(), message.location().url || page.url());
      });
      page.on('pageerror', (error) =>
        record('pageerror', `${error.name}: ${error.message}`, stackSource(error) ?? page.url()),
      );
    };

    context.on('page', watch);
    context.pages().forEach(watch);
    await use(context);
    listening = false;

    if (errors.length === 0) return;

    const format = (list: BrowserError[]) =>
      `${list.length} browser error(s):\n\n${list.map((error) => error.text).join('\n\n')}`;
    await testInfo.attach('console-errors', { body: format(errors), contentType: 'text/plain' });

    const failing =
      failOnConsoleErrors === 'all-domains'
        ? errors
        : failOnConsoleErrors === 'own-domain'
          ? errors.filter((error) => !error.thirdParty)
          : [];
    if (failing.length > 0 && testInfo.status === testInfo.expectedStatus)
      throw new Error(format(failing));
    console.warn(`[${testInfo.title}] ${format(errors)}`);
  },
});
