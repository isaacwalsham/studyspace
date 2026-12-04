# StudySpace, hi-fi prototype

**Live:** https://isaacwalsham.github.io/studyspace/

CMP-6039A Human Computer Interaction, coursework 002, group G17.
A web app that helps UEA students find a free study space that suits how they work, and book group rooms.

## How to run it
Open the live link, or double-click `index.html`. There is nothing to install and no build step.
Sign in with any email ending in `@uea.ac.uk` and a password with at least 8 characters, an upper case letter, a lower case letter, a number and a symbol (for example `Study47!`), then enter the verification code `123456`. **This is a prototype**, so:
- no real account is made, and the password is only checked against those rules, never saved
- no verification code is really sent: the second step is simulated, and the code is always `123456`
- everything is saved only in your own browser (localStorage)
- busyness, rooms and taken slots are made-up data, and walking is simulated

Settings → About → **Reset all app data** starts again from the sign-in screen.

## What works
- **Find:** Filters and Sort sit side by side, the filters that are on show as chips underneath, and results are listed below. A big interactive map fills the rest of the screen: drag, scroll or pinch to zoom, and use the zoom buttons. Building names appear as you zoom in, and labels that would overlap are hidden until there's room. The map stops at the edge of campus, with Colney Lane to the west. The page never scrolls, only the results list does
- **Space details:** tapping a pin or a result slides a card up over the map and highlights the pin. It shows how busy it is (Plenty of Seats, Some Seats, Busy or Full, always a word as well as a colour), every feature as an icon and a word, the match score and how it's worked out, and a less busy alternative when the space is busy. The alternative also has everything you filtered for
- **Compare:** press Compare on a space and a table opens straight away with that space and your next two best matches: how busy, match score, walk, noise, light, sockets, food, access, seats, hours and whether each has what you asked for. Spaces can be removed (×) or added from a dropdown inside the table. The best in each row is labelled Best, not just coloured. On phones the table scrolls sideways with the row names fixed
- **Directions:** the route follows the real campus footpaths, found with A* search over the OpenStreetMap paths. To keep it simple, routes never cut through buildings: any bit of path inside a building outline is left out. A simulated walk follows it on the same map, warns you if an open space fills up on the way (not for a room you've booked), and asks how busy it is when you arrive. Walk times, Nearest sorting and the "less busy nearby" suggestion all use the real walking distance
- **Book a Room:** uses the full width of the screen. Pick the number of people and the day along the top, then filter and sort with the same toolbar as Find. Rooms show as cards with their match score and a strip of the day's free times. Times after a room closes show as Closed. Picking a room slides the cards to the left and opens a panel on the right with its details and times, where you can book it (on phones the panel slides in over the screen). Confirming shows a summary modal, and Undo is available afterwards
- **My Bookings:** upcoming bookings with directions and cancel (with undo), plus past bookings with "Book again"
- **Live busyness:** report how busy a space is, with an optional photo. Every update is checked by a pretend moderator for a few seconds, and the busyness only changes once it's approved. Undo and change work at any point. The photo is only shown on your device and is never saved. You can also ask for an update (a simulated reply arrives)
- **Settings:** profile picture (initials or an icon, in any colour), display name, accent colour, light/dark/auto theme (the accent colours are greyed out while Colour Blind Mode is on, since it picks its own), simulated location or a chosen starting point (walk times update), larger text, high contrast, reduce motion, filling-up alerts, about, and reset
- **Keyboard:** everything works with Tab, Enter and Space. W and A also go back a control, S and D go forward, and Space on a selected result jumps to its Directions button. After a toggle or filter changes, focus stays on the same control instead of jumping to the top. Pop-ups keep Tab inside them, Escape closes them, and focus goes back to the button that opened them
- **Sign in:** the password must meet the rules above, and the error lists every rule it still misses. Show/Hide reveals what you typed. A second step then asks for a six-digit verification code, as two-factor sign-in would. It's simulated, so the code is always 123456, and Back to Sign In returns to the first step
- **Help:** the FAQ opens from a Help section in Settings, so the tab bar keeps to the main tasks. Settings → About says what StudySpace is for. Settings stays lit in the tabs while you're on the FAQ. At the bottom of the FAQ you can send a question
- **Inbox:** the bell tab. After you send a question from the FAQ it shows a dot, and the Inbox shows your question with a reply from support. The reply is made up for the prototype, picked by the words in your question (booking, cancelling, busyness, directions, sign-in or accessibility)
- **Page tours:** the first time you open Find, Book a Room, My Bookings or Settings, the screen dims and an outline is drawn around each part in turn, with a card (and a little arrow) saying what it does. Back, Next and Skip, arrow keys and Escape work. Long pages scroll to each part, and on phones Find switches between the list and the map. The Replay the Tours button in Settings → About shows them all again
- **Help for each task:** booking a room, updating how busy a space is and directions each have a **?** button that opens a short tip. The first time you do each task the tip opens by itself. The ? opens on tap, not hover, so it works on touch screens
- **Terms and Conditions and Privacy Policy:** linked under Sign In and in Settings → About, and readable before signing in. Laid out like the Physique Pilot legal pages: title, effective and updated dates, a numbered contents list, then numbered sections with lists, a table and highlighted notes. They're made up for the prototype but true about what it does, for example that everything stays in your browser

**Writing style:** titles, buttons and labels use title case ("Book a Room"). Sentences, like descriptions and messages, use sentence case.

**Seed data:** 28 open study spaces and 12 bookable rooms, each placed on its real building using OpenStreetMap outlines. Busyness, seats and taken times are made up. Taken times are "seeded" from the room and date, so they stay the same every time you look.

## How "Best match" works
It has two steps, so it's easy to explain:
1. **Filter:** a best match must have **everything** you asked for, be within your walking limit, and be usable (not full, or for a room, have a free time that day). Everything else goes under "Other spaces" with what it's missing.
2. **Rank:** best matches are sorted by a **match score out of 100**, made of three parts, each scored from 0 to 1:

| Open spaces | Weight | Rooms | Weight |
|---|---|---|---|
| Free seats (1 − busyness) | 50 | Free times left that day | 50 |
| Short walk (1 − walk ÷ 15 min) | 30 | Short walk (1 − walk ÷ 15 min) | 30 |
| Up-to-date info (1 − minutes since update ÷ 30) | 20 | Right size (group ÷ capacity) | 20 |

For example, a space that's 20% busy, 6 minutes away and updated 3 minutes ago scores 0.8 × 50 + 0.6 × 30 + 0.9 × 20 = **76**. Each space's card has a "How is this worked out?" section showing its own breakdown. The code is `scoreParts` in `js/helpers.js`.

## Changes from our Lab 7 think-aloud test
| Issue found | What we changed |
|---|---|
| Filters not clearly labelled, and it was hard to tell which were on | Filters and Sort buttons side by side. The Filters button shows a count, and every filter that's on shows as a chip underneath, which you can tap to remove. Clear all has an undo |
| Best match showed rooms that didn't meet the filters | Best matches must meet **every** filter. Others are listed separately with what they're missing |
| Bookable rooms mixed with open spaces, and rooms too small still shown | A separate Book a room tab. The group size comes first, rooms that are too small are hidden, and a note says how many. Rooms show as square pins on the map |
| The busyness popup closed straight away, so people were unsure it worked | A confirmation step with Undo, Change my answer and Done |
| Undo after booking disappeared after 8 seconds (heuristic evaluation) | Undo stays until it's closed, and bookings can be cancelled any time |
| Icons only explained on hover, which touch screens can't do (heuristic evaluation) | Every icon has a text label |

## Files
| File | What it does |
|---|---|
| `index.html` | The page shell: top bar, tabs, toast, banner, modal |
| `css/style.css` | All styling: colour tokens first (accent, dark mode, high contrast), then shared components, then each screen |
| `js/data.js` | Made-up spaces, rooms, filters, places and choices |
| `js/store.js` | Saves and loads the user's data in localStorage |
| `js/helpers.js` | Icons, walk times, busyness, matching, the match score, booking days and times |
| `js/components.js` | Shared building blocks: buttons, chips, tags, the filter and sort toolbar, modals, menus, toasts, banners |
| `js/map.js` | Draws the campus map and makes it drag, zoom and respond to taps |
| `js/routes.js` | Turns the OpenStreetMap footpaths into a graph, leaving out any path inside a building, and finds walking routes with A* search |
| `js/screens/*.js` | One file per screen: start, find, book, bookings, settings, faq, inbox, legal (terms and privacy). |
| `js/tour.js` | The page tours and the ? help tips. The tour steps and tips are in `data.js` |
| | `app.js` also has `flipCards`, which makes cards slide to their new places when the layout changes |
| `js/app.js` | Picks the screen from the address (e.g. `#/find/lib2`) and holds every button action |
| `js/map-data.js` | Campus shapes from OpenStreetMap (© OpenStreetMap contributors, ODbL) |

Plain HTML, CSS and JavaScript with no libraries.

## AI use
Built with help from Claude (Anthropic), working from our own personas, requirements, mid-fi prototype and Lab 7 findings. Declared in the video and the reflective reports.
