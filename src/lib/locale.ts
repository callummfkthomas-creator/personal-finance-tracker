/**
 * Where the app formats money and dates for. Change these two lines to move
 * the whole app to another country: every currency figure and worded date
 * reads from here.
 */
export const LOCALE = "en-AU";
export const CURRENCY = "AUD";

/**
 * How an ambiguous statement date like 03/04/2026 is read when nothing in the
 * file settles it. Australian banks write day first.
 */
export const DEFAULT_DATE_FORMAT = "DMY" as const;
