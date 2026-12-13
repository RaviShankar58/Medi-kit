import { createCn } from 'cn/config'

/**
 * Class joiner with Tailwind conflict resolution. The custom type sizes from globals.css must be
 * registered as font sizes; otherwise `text-title` is read as a text colour and silently dropped
 * when a colour such as `text-foreground` follows it.
 */
export const cn = createCn({
  extend: { classGroups: { 'font-size': [{ text: ['display', 'title', 'lead'] }] } },
})
