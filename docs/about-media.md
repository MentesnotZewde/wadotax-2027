# About us media

[Local preview](http://localhost:3000/about-us) · [Page](../src/app/about-us/page.jsx) · [Photo lettering](../src/app/about-us/WordArt.jsx) · [Carousel records](../src/app/about-us/videos.mjs)

## Images

All files are in `public/about/`. The shared site logo and footer stay in the existing layout.

### Page photos (owner-supplied, 2026-12-12)

Each letter photo is pre-cropped to its letter's 170 × 225 (A) or 178 × 225 (O) box and exported at about 2.2× that size as WebP (quality 80), so the SVG needs no offsets. The three letter photos are preloaded with high priority; the founder photo goes through next/image (responsive WebP/AVIF, lazy, blurred preview) and unveils upward once when it scrolls into view.

| File                                                               | Pixels    | Size  | Used in          | Source crop                                                                                                |
| ------------------------------------------------------------------ | --------- | ----- | ---------------- | ---------------------------------------------------------------------------------------------------------- |
| [letter-a-green.webp](../public/about/letter-a-green.webp)         | 374 × 495 | 12 KB | First A          | Smiling woman, green top: x 59, y 15, 837 × 1108 of 1024 × 1536                                            |
| [letter-o-pinstripe.webp](../public/about/letter-o-pinstripe.webp) | 392 × 495 | 16 KB | O                | Mustefa Wado, black-and-white pinstripe suit: x 284, y 81, 554 × 701 of 1122 × 1402                        |
| [letter-a-blue.webp](../public/about/letter-a-blue.webp)           | 374 × 495 | 14 KB | Second A         | Smiling woman, brown top on blue: x 136, y 0, 728 × 963 of 1023 × 1537                                     |
| [founder-portrait.webp](../public/about/founder-portrait.webp)     | 800 × 914 | 41 KB | Mission portrait | Mustefa Wado, navy suit and tie on grey (owner-supplied 2026-12-15): x 0, y 12, 1122 × 1282 of 1122 × 1402 |

To replace a letter photo, crop the source to the letter's aspect ratio (A 170:225, O 178:225) with the face in the upper half, export at 374 × 495 (A) or 392 × 495 (O) and keep the file name. For the founder photo, keep a 7:8 crop and update its `blurDataURL` in page.jsx.

### Carousel covers (owner-supplied, 2026-12-12)

Each cover is cropped to the card's 0.84 aspect ratio and exported at 560 × 667 WebP (quality 78), so videos.mjs needs no `crop`. next/image serves them lazily at card size.

| File                                                             | Size  | Card                          | Photo                                              |
| ---------------------------------------------------------------- | ----- | ----------------------------- | -------------------------------------------------- |
| [cover-studio.webp](../public/about/cover-studio.webp)           | 36 KB | 1 · In the studio             | Navy sweater at a red microphone, bookshelf behind |
| [cover-podcast.webp](../public/about/cover-podcast.webp)         | 47 KB | 2 · Podcast conversation      | Houndstooth jacket at a podcast microphone         |
| [cover-green-top.webp](../public/about/cover-green-top.webp)     | 16 KB | 3 · Uber drivers in Canada    | Smiling woman in a green top, hands clasped        |
| [cover-blue-wall.webp](../public/about/cover-blue-wall.webp)     | 22 KB | 4 · Year-end driver checklist | Smiling woman in a brown top against a blue wall   |
| [cover-office.webp](../public/about/cover-office.webp)           | 39 KB | 5 · Inside our Toronto office | Office with the WadoTax sign and Canadian flag     |
| [cover-office-desk.webp](../public/about/cover-office-desk.webp) | 29 KB | 6 · A look around WadoTax     | At the desk in front of the people mural           |
| [cover-mic.webp](../public/about/cover-mic.webp)                 | 27 KB | 7 · Behind the wheel          | Black blazer at a podcast microphone               |

None of the supplied photos shows driving, so the driver cards (3, 4 and 7) use portraits; swap them when road photos are available. The temporary composites (covers-demo, studio-demo, office-demo, portraits-demo) and the earlier navy-suit cover were deleted. The original founder portrait mustefa.jpg is kept in public/about/ but no longer used.

### Story film

| File                                                 | Pixels     | Used in       | Notes                                                       |
| ---------------------------------------------------- | ---------- | ------------- | ----------------------------------------------------------- |
| [story-poster.jpg](../public/about/story-poster.jpg) | 1280 × 720 | Story preview | The 2009 Danforth address in this 2024 scene is historical. |

The Canadian flag in the T is drawn in WordArt.jsx. The remaining letter shapes are also inline SVG.

## Local film

[story.mp4](../public/about/story.mp4) runs for 42 seconds at 1280 × 720 with instrumental music and on-screen text. When replacing the film, update the poster, [story.vtt](../public/about/story.vtt) chapter times, transcript and duration label in page.jsx together.

The kit identifies the following stock footage as illustrative. The people and locations do not document actual clients or premises. Review the [Mixkit licence](https://mixkit.co/license/#videoFree) before publication. The kit includes the edited film only.

| Time    | Source from the kit                                                                                       |
| ------- | --------------------------------------------------------------------------------------------------------- |
| 0–6 s   | [Airplane window](https://mixkit.co/free-stock-video/pink-sunset-seen-from-a-plane-window-4204/)          |
| 6–12 s  | [Working together](https://mixkit.co/free-stock-video/office-workers-hands-typing-on-their-devices-4835/) |
| 12–18 s | [Laptop](https://mixkit.co/free-stock-video/hands-of-a-girl-working-on-a-computer-4938/)                  |
| 18–24 s | [Toronto skyline](https://mixkit.co/free-stock-video/city-skyline-1640/)                                  |
| 24–30 s | [Car dashboard](https://mixkit.co/free-stock-video/dashboard-of-a-car-72/)                                |
| 30–36 s | [Reviewing documents](https://mixkit.co/free-stock-video/signing-a-contract-241/)                         |
| 36–42 s | Founder portrait and the move to 2017 Danforth Avenue, 3rd Floor, Suite 300                               |

## TikTok carousel

The titles below are working labels from the kit. All seven players identified the account as @wadotax during preview. Confirm each title and select a matching cover before publishing. The current crops are illustrative.

| Card | Video and working label                                                                | Cover               |
| ---- | -------------------------------------------------------------------------------------- | ------------------- |
| 1    | [In the studio](https://www.tiktok.com/@wadotax/video/7623837989109648656)             | see Carousel covers |
| 2    | [Podcast conversation](https://www.tiktok.com/@wadotax/video/7623471829386022161)      | see Carousel covers |
| 3    | [Uber drivers in Canada](https://www.tiktok.com/@wadotax/video/7589754668004199696)    | see Carousel covers |
| 4    | [Year-end driver checklist](https://www.tiktok.com/@wadotax/video/7715129821336063253) | see Carousel covers |
| 5    | [Inside our Toronto office](https://www.tiktok.com/@wadotax/video/7707075785957461269) | see Carousel covers |
| 6    | [A look around WadoTax](https://www.tiktok.com/@wadotax/video/7706676086620294421)     | see Carousel covers |
| 7    | [Behind the wheel](https://www.tiktok.com/@wadotax/video/7710648250033802517)          | see Carousel covers |

For an individual cover, save an approved portrait image such as an 800 × 960 WebP in `public/about/`. Set its `image` URL, actual `width` and `height` in videos.mjs and remove that record’s `crop`. Keep each video ID quoted to preserve all digits. Check each card in the centre position. The player contacts TikTok only after a visitor presses Play.
