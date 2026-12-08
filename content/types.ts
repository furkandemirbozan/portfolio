// Shared content types. Plain TypeScript, no framework imports.

export type Locale = 'tr' | 'en';

export const locales: readonly Locale[] = ['tr', 'en'];
export const defaultLocale: Locale = 'tr';

/** A value that exists in both site languages. */
export type Localized<T = string> = { tr: T; en: T };

/**
 * Marker used for content that only the site owner can provide.
 * The UI should hide (or visibly flag in dev) any string that starts with it.
 */
export const TODO_PREFIX = 'TODO:';

export function isTodo(value: string | null | undefined): boolean {
  return typeof value === 'string' && value.startsWith(TODO_PREFIX);
}
