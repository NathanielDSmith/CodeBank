import { Section, PageContent } from '../types/index';

export const regexSections: Section[] = [
  { id: 'overview', title: 'Overview', icon: '📖' },
  { id: 'basics', title: 'Basics', icon: '🔤' },
  { id: 'character-classes', title: 'Character Classes', icon: '📦' },
  { id: 'quantifiers', title: 'Quantifiers', icon: '🔢' },
  { id: 'anchors', title: 'Anchors & Boundaries', icon: '⚓' },
  { id: 'groups', title: 'Groups & Capturing', icon: '🎯' },
  { id: 'lookahead', title: 'Lookahead & Lookbehind', icon: '👀' },
  { id: 'flags', title: 'Flags', icon: '🚩' },
  { id: 'patterns', title: 'Common Patterns', icon: '✅' },
];

export const regexContent: PageContent = {
  basics: [
    {
      title: 'Creating and using regex in JavaScript',
      examples: [
        {
          title: 'Regex literal vs constructor',
          code: `// Literal — prefer this for static patterns
const re = /hello/i;

// Constructor — use when pattern is dynamic
const term = 'hello';
const re = new RegExp(term, 'i');
const re = new RegExp(\`^\${term}$\`, 'gi'); // interpolate carefully

// Core methods
const str = 'Hello World';

re.test(str);                  // → true  (does it match?)
str.match(/world/i);           // → ['World']  (first match + groups)
str.match(/[aeiou]/gi);        // → ['e', 'o', 'o']  (all with /g)
str.search(/world/i);          // → 6  (index of first match, -1 if none)
str.replace(/world/i, 'JS');   // → 'Hello JS'
str.replaceAll(/o/g, '0');     // → 'Hell0 W0rld'
str.split(/\s+/);              // → ['Hello', 'World']

// matchAll — all matches with groups
const matches = [...str.matchAll(/(\w+)/g)];
// matches[0] → ['Hello', 'Hello']
// matches[1] → ['World', 'World']`,
          keyIdeas: [
            'test() is fastest for boolean "does it match?" checks',
            'match() without /g returns the first match + capture groups',
            'match() with /g returns all matches but loses capture groups — use matchAll()',
            'Escape special chars in RegExp constructor: new RegExp(term.replace(/[.*+?^${}()|[\\]\\\\]/g, "\\\\$&"))',
          ],
        },
      ],
    },
  ],

  'character-classes': [
    {
      title: 'Matching specific character types',
      examples: [
        {
          title: 'Built-in shorthand classes',
          code: `// Shorthand character classes
\\d   digit             [0-9]
\\D   non-digit         [^0-9]
\\w   word char         [a-zA-Z0-9_]
\\W   non-word
\\s   whitespace        [ \\t\\n\\r\\f\\v]
\\S   non-whitespace
.    any char except newline  (use [\\s\\S] to include newline)

// Examples
/\\d{4}/    → matches '2025'
/\\w+/      → matches 'hello_world'
/\\s+/      → matches '   ' or '\\n'
/\\S+/      → matches any non-whitespace sequence`,
        },
        {
          title: 'Custom character classes',
          code: `// Square brackets define a set — matches ONE character from the set
/[aeiou]/       → any vowel
/[a-z]/         → any lowercase letter
/[A-Za-z]/      → any letter
/[0-9a-f]/      → hex digit
/[^aeiou]/      → any NON-vowel (^ inside [] negates)

// Special chars lose most meaning inside []
/[.+*?]/        → literal . + * ?  (no escaping needed)
/[-]/           → literal hyphen (place at start or end to avoid range)
/[\\d\\w\\s]/  → combine shorthands

// Examples
'grey'.match(/gr[ae]y/)   → ['grey']   // matches grey or gray
'hello'.match(/[^aeiou]+/g) → ['h', 'll']  // consonant runs`,
        },
        {
          title: 'Unicode character classes (ES2018+)',
          code: `// Use /u flag for full Unicode support
/\\p{Letter}/u        → any Unicode letter
/\\p{Number}/u        → any Unicode number
/\\p{Emoji}/u         → emoji
/\\p{Script=Latin}/u  → Latin script characters
/\\p{Lu}/u            → uppercase letters

'Héllo'.match(/\\p{Letter}+/gu)  → ['Héllo']
'2+3=5'.match(/\\p{Number}+/gu)  → ['2', '3', '5']`,
        },
      ],
    },
  ],

  quantifiers: [
    {
      title: 'How many times to match',
      examples: [
        {
          title: 'Quantifier syntax',
          code: `// Quantifiers apply to the preceding element (char, group, class)
*       zero or more        /bo*/   → 'b', 'bo', 'boo', 'booo'
+       one or more         /bo+/   → 'bo', 'boo' (not 'b')
?       zero or one         /colo?r/ → 'color' or 'colour'
{n}     exactly n           /\\d{4}/  → '2025'
{n,}    n or more           /\\d{3,}/ → '100', '1000', '99999'
{n,m}   between n and m     /\\d{2,4}/ → '12', '123', '1234'

// Examples
/https?/      → 'http' or 'https'
/go+gle/      → 'gogle', 'google', 'gooogle'...
/\\d{1,3}/    → 1–3 digits`,
        },
        {
          title: 'Greedy vs lazy quantifiers',
          code: `// Greedy (default) — matches as MUCH as possible
const html = '<em>hello</em> world <em>foo</em>';
html.match(/<em>.*<\\/em>/);    // → '<em>hello</em> world <em>foo</em>'  ⚠️

// Lazy (add ?) — matches as LITTLE as possible
html.match(/<em>.*?<\\/em>/);   // → '<em>hello</em>'  ✓
html.match(/<em>.*?<\\/em>/g);  // → ['<em>hello</em>', '<em>foo</em>']

// Quantifiers + lazy modifier
*?   +?   ??   {n,m}?

// Often better: use a negated class instead of .*?
/<em>([^<]*)<\\/em>/g   // match anything except < inside tags`,
          keyIdeas: [
            'Greedy quantifiers cause backtracking — can be very slow on long strings',
            'Lazy ? is cleaner than greedy for known delimiters (like HTML tags)',
            'Negated character classes [^<] are often fastest and clearest',
          ],
        },
      ],
    },
  ],

  anchors: [
    {
      title: 'Position matching',
      examples: [
        {
          title: 'Anchors and word boundaries',
          code: `^   start of string (or line with /m)
$   end of string   (or line with /m)
\\b  word boundary
\\B  non-word boundary

// Start / end
/^hello/.test('hello world')  → true
/^hello/.test('say hello')    → false
/world$/.test('hello world')  → true

// Exact match
/^\\d{4}$/.test('2025')  → true
/^\\d{4}$/.test('20259') → false

// Word boundary
/\\bcat\\b/.test('cat')       → true
/\\bcat\\b/.test('catch')     → false
/\\bcat\\b/.test('the cat.')  → true

// Multiline — ^ and $ match per line
'line1\\nline2'.match(/^\\w+$/gm)  → ['line1', 'line2']`,
        },
      ],
    },
  ],

  groups: [
    {
      title: 'Capturing and non-capturing groups',
      examples: [
        {
          title: 'Capture groups',
          code: `// () creates a capture group — saved in match result
const re = /(\\d{4})-(\\d{2})-(\\d{2})/;
const m = '2025-06-15'.match(re);
// m[0] → '2025-06-15'  (full match)
// m[1] → '2025'        (group 1)
// m[2] → '06'          (group 2)
// m[3] → '15'          (group 3)

// Named capture groups — much clearer
const re = /(?<year>\\d{4})-(?<month>\\d{2})-(?<day>\\d{2})/;
const { groups } = '2025-06-15'.match(re);
groups.year   // → '2025'
groups.month  // → '06'
groups.day    // → '15'

// Backreference to a group (within the pattern)
/(\\w+)\\s\\1/.test('hello hello')  → true  // \\1 = same as group 1
/(\\w+)\\s\\1/.test('hello world')  → false`,
        },
        {
          title: 'Non-capturing groups and alternation',
          code: `// (?:) — group without capturing (better performance)
/(?:https?:\\/\\/)?(\\w+\\.\\w+)/
// captures only the domain, not the protocol group

// Alternation with groups
/(?:cat|dog|bird)/   → 'cat', 'dog', or 'bird'
/(cat|dog)s?/        → 'cat', 'cats', 'dog', 'dogs'

// Replace with capture groups
'2025-06-15'.replace(
  /(?<year>\\d{4})-(?<month>\\d{2})-(?<day>\\d{2})/,
  '$<day>/$<month>/$<year>'
);
// → '15/06/2025'

// Or with a function
'hello world'.replace(/(\\w+)/g, (match) => match.toUpperCase());
// → 'HELLO WORLD'`,
        },
      ],
    },
  ],

  lookahead: [
    {
      title: 'Lookahead and lookbehind (zero-width assertions)',
      examples: [
        {
          title: 'Lookahead — match only if followed by…',
          code: `// Positive lookahead  (?=...)  — must be followed by
// Negative lookahead  (?!...)  — must NOT be followed by

// Price: match digits only if followed by a currency symbol
'100€ and 200$'.match(/\\d+(?=[€$])/g)   → ['100', '200']

// Passwords: digit only if not followed by another digit
// (i.e., isolated digit) — useful in validation
'abc1de2f'.match(/\\d(?!\\d)/g)           → ['1', '2']

// Split before uppercase (camelCase → words)
'helloWorldFoo'.split(/(?=[A-Z])/)        → ['hello', 'World', 'Foo']`,
          keyIdeas: [
            'Lookahead is zero-width — it matches a position, not a character',
            'The lookahead content is not included in the match result',
            'Use lookahead for context-sensitive matching without consuming characters',
          ],
        },
        {
          title: 'Lookbehind — match only if preceded by…',
          code: `// Positive lookbehind  (?<=...)  — must be preceded by
// Negative lookbehind  (?<!...)  — must NOT be preceded by

// Extract numbers after a currency symbol
'€100 and $200'.match(/(?<=[€$])\\d+/g)  → ['100', '200']

// Match 'px' values not preceded by 'font-size:'
// Negative lookbehind
'margin: 10px; font-size: 14px'.match(/(?<!font-size: )\\d+px/g)
// → ['10px']  (skips '14px')

// Note: lookbehind requires a fixed-width pattern in most engines
// (?<=\\d+) is NOT valid — (?<=\\d) is OK (fixed width)`,
        },
      ],
    },
  ],

  flags: [
    {
      title: 'Regex flags',
      examples: [
        {
          title: 'All JavaScript flags',
          code: `/pattern/i   i — case-insensitive
/pattern/g   g — global (find all matches, not just first)
/pattern/m   m — multiline (^ and $ match line boundaries)
/pattern/s   s — dotAll (. matches newlines too)
/pattern/u   u — Unicode mode (enables \\p{...} classes)
/pattern/d   d — indices (match.indices contains [start, end] per group)
/pattern/v   v — unicode sets (v2, enables set operations in [])

// Common combos
/hello/gi    → all 'hello' occurrences, case-insensitive
/^\\w+$/gm   → all words at start of each line

// Dotall — . includes newlines
const html = '<div>\\nhello\\n</div>';
html.match(/<div>(.+)<\\/div>/s)?.[1]  // → '\\nhello\\n'

// Example: extract all email addresses (case-insensitive)
const text = 'Contact Alice@Example.COM or bob@domain.io';
text.match(/[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,}/gi);
// → ['Alice@Example.COM', 'bob@domain.io']`,
        },
      ],
    },
  ],

  patterns: [
    {
      title: 'Common ready-to-use patterns',
      examples: [
        {
          title: 'Validation patterns',
          code: `// Email (pragmatic — not RFC-perfect, but handles 99% of cases)
const email = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$/;

// URL
const url = /^https?:\\/\\/[^\\s/$.?#].[^\\s]*$/i;

// Phone (international)
const phone = /^\\+?[1-9]\\d{1,14}$/;  // E.164 format

// Password (min 8 chars, 1 uppercase, 1 lowercase, 1 digit, 1 special)
const password = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[!@#$%^&*]).{8,}$/;

// UUID v4
const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

// Hex color
const hexColor = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i;

// Semantic version
const semver = /^(0|[1-9]\\d*)\\.(0|[1-9]\\d*)\\.(0|[1-9]\\d*)(?:-(.*?))?(?:\\+(.*))?$/;`,
        },
        {
          title: 'Extraction patterns',
          code: `// Extract all URLs from text
const urlRegex = /https?:\\/\\/[^\\s<>"{}|\\\\^[\\]]+/g;
text.match(urlRegex) ?? [];

// Extract hashtags
text.match(/#[\\w]+/g) ?? [];

// Extract @mentions
text.match(/@[\\w]+/g) ?? [];

// Strip HTML tags
html.replace(/<[^>]*>/g, '');

// Extract content between curly braces
'Hello {name}, you have {count} messages'.match(/\\{(\\w+)\\}/g);
// → ['{name}', '{count}']

// Named group version
[...'Hello {name}'.matchAll(/\\{(?<key>\\w+)\\}/g)]
  .map(m => m.groups.key);  // → ['name']`,
        },
        {
          title: 'String transformation patterns',
          code: `// camelCase → kebab-case
const toKebab = s => s
  .replace(/([A-Z])/g, '-$1')
  .toLowerCase();
toKebab('myVariableName') // → 'my-variable-name'

// kebab-case → camelCase
const toCamel = s => s.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
toCamel('my-variable-name') // → 'myVariableName'

// Trim extra whitespace
str.replace(/\\s+/g, ' ').trim();

// Replace template placeholders
const template = 'Hello {name}, welcome to {place}!';
const vars = { name: 'Alice', place: 'CodeBank' };
template.replace(/\\{(\\w+)\\}/g, (_, key) => vars[key] ?? _);
// → 'Hello Alice, welcome to CodeBank!'

// Escape regex special chars (for use in RegExp constructor)
const escapeRegex = s => s.replace(/[.*+?^${}()|[\\]\\\\]/g, '\\\\$&');`,
        },
      ],
    },
  ],
};
