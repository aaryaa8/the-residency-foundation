// Keeps names and short tails together when a line wraps, so "The Residency
// Foundation", "The Hack Foundation", "Hack Club" and "a 501(c)(3)" never split and no line ends a
// paragraph with one short word on its own. The words themselves are untouched.
const NB = ' ';

export const tidy = (text: string) =>
  text
    .replace(/The Residency Foundation/g, `The${NB}Residency${NB}Foundation`)
    .replace(/The Residency(?=[ ,.;:])/g, `The${NB}Residency`)
    // a hyphenated word or number stays on 1 line: "12-week", "81-2908499", "real-time"
    .replace(/(?<=[A-Za-z0-9])-(?=[A-Za-z0-9])/g, '-\u2060')
    .replace(/The Hack Foundation/g, `The${NB}Hack${NB}Foundation`)
    .replace(/Hack Club/g, `Hack${NB}Club`)
    .replace(/San Francisco/g, `San${NB}Francisco`)
    .replace(/\b(a|own) 501\(c\)\(3\)/g, `$1${NB}501(c)(3)`)
    // a number stays with the word it counts, and a month with its year: "2 years", "10 fellows", "April 2027"
    .replace(/(\d) (?=[a-z])/g, `$1${NB}`)
    .replace(/(January|February|March|April|May|June|July|August|September|October|November|December) (?=\d{4})/g, `$1${NB}`)
    // "EIN" stays with its number
    .replace(/EIN (?=\d)/g, `EIN${NB}`)
    // "501(c)(3)" stays whole
    .replace(/501\(c\)\(3\)/g, '501(c)\u2060(3)')
    .replace(/ (\S{1,10})$/, `${NB}$1`);

// A body paragraph as HTML, with the phrases listed in `emphasis` (src/content/site.ts) set in bold.
// The words are untouched: the text is tidied and escaped first, and the phrases are then wrapped.
import { emphasis } from '../content/site';

const escape = (text: string) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
// a phrase is matched as it reads after tidying, whichever kind of space sits between its words
const needle = (phrase: string) =>
  escape(tidy(`${phrase} .`).slice(0, -2))
    .replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    .replace(/[ \u00a0]/g, '[ \u00a0]');
const bold = new RegExp([...emphasis].sort((a, b) => b.length - a.length).map(needle).join('|'), 'g');

export const rich = (text: string) => escape(tidy(text)).replace(bold, '<strong>$&</strong>');
