# Design files

These are the original screen designs from the Claude design canvas: https://claude.ai/artifact/1VrcahMkyQPJdxB2D2Cu8h

Each `.dc.html` file is one phone screen (390 x 844) written in the canvas's "Design Component" format: HTML markup plus a small script block at the bottom (`class Component extends DCLogic`) that holds the screen's data and interactions. They will not open correctly on their own in a browser, because they depend on the canvas runtime (`support.js`). Read them as a reference for layout, copy, and colors.

| File | Screen |
| --- | --- |
| Main.dc.html | Dashboard |
| Lessons.dc.html | Lesson library (12 groups, 73 lessons) |
| Flashcards.dc.html | Flashcards |
| Audio.dc.html | Audio lesson player |
| Video.dc.html | Video lesson |
| Test.dc.html | Practice test with walkthrough |
| Print.dc.html | Printables |
| Settings.dc.html | Settings, including all palette choices |
| Palettes.dc.html | Color palette reference sheet with hex codes |
| canvas.json | How the screens are laid out on the canvas |

The working app in `src/` already implements these screens. When design and code disagree, the code is newer.
