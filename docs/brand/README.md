# Logo and other brand files

## My logo

![The three concepts in both themes, large and at favicon size](concepts.png)

| Concept | Idea |
| --- | --- |
| 1. Monogram | One continuous line writes MV. The last stroke of the M is the first stroke of the V |
| 2. Geometric lettermark | A solid block M. The V is the wedge in its top |
| 3. Wordmark | The full name in Instrument Sans, with square accent dots on the i and the j |

**In use for now: concept 1.** It is provisional until I have chosen. It is the only one of the three that contains both
letters and still reads at 16 pixels. The wordmark needs one of the others as its favicon.

To switch, change `components/mark.tsx` and `app/icon.svg`, then run `node scripts/build-brand.mjs`.

## Company and university logos

Downloaded on December 30, 2026 from the owners' websites. They belong to their owners, and they only show where I worked
and studied. They sit on white in both themes.

| File in `content/logos/` | Source |
| --- | --- |
| `kent-state-university.png` | Logo package on [kent.edu/brand/logos](https://www.kent.edu/brand/logos), horizontal version in RGB |
| `bluepine-software.png` | Header of [bluepinesoftware.com](https://www.bluepinesoftware.com/) |
| `mtouch-labs.png` | Header of [mtouchlabs.com](https://www.mtouchlabs.com/), converted from WebP |
| `worldpay.png` | Preview image of [worldpay.com](https://www.worldpay.com/en). Cropped: the original adds the line “is now global payments” |

I have not asked any of them for permission. Remove a logo here and in `content/` if its owner objects.

## Technology logos

`public/tech/` holds each project's own logo. JavaScript and Next.js come from [Devicon](https://devicon.dev) (MIT license).
In the Next.js one the letter is cut out, so that it shows on dark as well.
