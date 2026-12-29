3BL_Indie - Forged in Formation website (rebuilt 1 October 2026; the studio is 3BL_Indie from 18 October 2026)

FIRE & FEALTY (added 27 December 2026): a free gift with no closing date. A medieval
tabletop battle (Godot 4.3, from the Animation- repo, folder fire-and-fealty/) that plays
in the browser and downloads for Windows and Linux. Its page is fire-and-fealty/index.html.
It also plays in place on free-stuff.html (#fealty, first on the page, above the New Year
gifts and with its own styles, so it stays when the New Year look goes). There's a card
under "Free" on games.html, one in Latest news on index.html, and one among the New Year
gifts on index.html, which goes when they do. The quote about the game James and his
brother played is in James's own words.
  - fire-and-fealty/play/ is the browser version. It has no engine of its own: it uses
    silly/costa-chaos/engine.* (the very same Godot 4.3 files), which saves 35 MB. Keep
    those files even if Costa Chaos goes.
  - To update it: export Web, Windows Desktop and Linux in the game's folder, run
    python3 tools/site_pack.py PATH_TO_THIS_SITE there, and change ?v= on the four download
    links (two on its page, two on free-stuff.html). The script fills play/ and downloads/
    and says how big the site is.
  - It adds about 143 MB: see SIZE below.

NEW YEAR 2027 (added 27 December 2026): the whole site wears a Happy New Year look, and
the Christmas presents are now "Free gifts for the New Year". It all hangs on new-year.js,
which every page that uses site.css loads first, and it takes itself down: from 1 February
2027 the colours, the greeting and the gifts go, and the site is back to its usual look. To
keep it up longer, or take it down sooner, change END at the top of new-year.js.
  Front page: a pixel night sky over County Down (Scrabo Tower, the Mournes, a harbour and
  the three of us) with fireworks, a countdown to midnight on New Year's Eve, and a row of
  gifts (#gifts) after the two videos. Free stuff page: the same sky and the gifts in full
  (#new-year; old links to #christmas, #xmas-joust and so on still work). Every other page:
  a ribbon under the menu.
  Anything marked data-new-year shows only while the look is on. Anything marked
  data-until="2027-01-06" goes on that day: that's Christmas Day Party's two cards, because
  its own page closes the download on Twelfth Night.
  Carpet Grand Prix isn't one of the gifts: its page said free until Christmas Day, and it
  closed itself on 26 December.
  The colours are the NEW YEAR block in site.css. brand/new-year-2027.jpg is the picture
  people see when free-stuff.html is shared (og:image and twitter:image at the top of it):
  give it another one in February.
  The Christmas version of the site is in the repo's history, commit 550b112.

THE CHRISTMAS SONG IS HIDDEN (27 December 2026): its card is still in index.html, near the
end of Latest news's cards, inside a comment that says how to bring it back next Christmas.
The film and its poster (video/the_roads_that_we_shared...) are still in video/.

SEA THEY ARE ANGRY, IN DEVELOPMENT (added 27 December 2026): the gameplay video has its own
section on the front page (#sea-they-are-angry, after the Forged in Formation trailer), and
three things point at it: the first card under "In development" on index.html and on
games.html, and the first post in Latest news. The video is
video/sea_they_are_angry_gameplay.mp4 (2 minutes, 1280x720, 46 MB), a smaller copy of
itch/trailer/SeaTheyAreAngry-gameplay.mp4 in the game's repo. Its section's colours are the
.sea lines at the end of site.css. The game has no store page, price or date yet, and the
site doesn't give one: when it has a page, add the link to the section, both cards and the
post.

HIPPO ISLAND'S NEW LOOK (28 December 2026): games.html's #hi section and card have nine new
pictures (screenshots/hi_new_*.jpg) and the trailer (video/hippo_island_trailer.mp4), all from
version 0.3.0. The October pictures and gameplay video are in the repo's history. To take the
pictures again, run tools/site_shots.gd in the game's folder. While itch.io still has 0.2.1,
the line under the trailer says so: shorten it to "The trailer, filmed in the game, December
2026." once 0.3.0 is up.

SIZE (28 December 2026): the site is 955 MB, counting a MB as a million bytes, and GitHub
Pages allows about 1 GB. Carpet Grand Prix's downloads (61 MB) went on 27 December to make
room for Fire & Fealty.

DRONES & TUNNELS, IN DEVELOPMENT (added 25 December 2026): the third game in the
Trenches & Tunnels series isn't out and has no store page yet, so it has its own
"In development" group, between "Coming to Steam" and "Out now", in the card grids on
index.html and games.html, and the first card in Latest news
(index.html#drones-and-tunnels, which both cards link to). The card is
<div class="game-card wide">: one wide card with the picture beside the words (styles in
the last block of site.css). Pictures: screenshots/dt_robot_tank_thumb.jpg and
screenshots/dt_drone_tower_thumb.jpg, from the game. When it gets a page or a store
link, point both cards at it; when it's out, move the card to "Out now" and drop "wide".

FORGED IN FORMATION IS OUT (tidied 25 December 2026): its card is first under "Out now"
on both pages. The front page's four posts from before release (14, 18 and 22 November,
12 December) and the release-day countdown script are gone; they're in the repo's
history. The front page says "Out now on Steam" at the top and in the 15 December post,
and the section at the bottom (still #wishlist, for old links) asks for a review.

MAKING-OF BOOK (added 30 November 2026): book/ is "Hold the Line: The Making of
Forged in Formation", a page-turning web book for students (gamesdevni.site/book).
book/index.html holds the whole text and paginates it in the browser (StPageFlip,
js/page-flip.browser.js, MIT); pictures in book/img, the game's fonts in book/fonts,
and 16 Word templates plus a zip in book/templates. The source of the text is the
Claude doc of the same name; the book is rebuilt from it, so edit there first.
Linked from the About page ("Read the making-of book") and its footer.

ABOUT PAGE (added 27 November 2026): about.html says who makes the games:
James, a 53-year-old dad from County Down, and his twin sons, aged 13 (the
boys are not named or pictured, on purpose). It has a short "How we make
them" panel that is open about using modern tools, AI among them. Linked
from the About item in the menu on index.html and games.html, from both
footers, and by a "Who makes our games" button in the front page's About
section. Its styles are the ABOUT PAGE block at the end of site.css.

Upload the whole folder as it is: index.html, games.html, site.css,
screenshots/, video/.

MAKE PIXEL SPRITES (added 4 December 2026): spriteforge/index.html is SpriteForge,
a single-file pixel sprite editor with an auto-animator (draw one base sprite, get
12 animations), a playable test stage and PNG sheet + JSON atlas + Godot 4 .tres
export. It is hosted here (not in free_music_makers) because it is not music. The
front page has a "Make your own pixel sprites" section (#sprites, right after #music;
styles in the MAKE PIXEL SPRITES block at the end of site.css) and a footer link. The
menu button that used to say "Free Music" now says "Free Tools" and still jumps to #music
(the sprites section sits directly under it). spriteforge/thumb.jpg and share.jpg are
the card and social images. Based on a user-supplied "SPRITEFORGE 8-BIT" file that did
not run (duplicate const declarations); the animator, presets and backdrops are its
code, the interface and save/export code were rewritten.
Animator 2 (same day): the auto-animator no longer slices the sprite into rigid zones. It finds
the head/torso/arms/legs/props by shape analysis, then stretches and rotates those parts so
limbs stay joined; blobs (slimes, snowmen, ghosts) get squash-and-stretch poses instead of
humanoid ones. Source of the engine: see the SpriteForge file, section 'Animator 2'.

MAKE GAME MUSIC (added 29 November 2026): two free chiptune tools for games
students, Bit Pocket, Jingle Bits, Grave Bits (horror), Astro Theremin
(a 1950s sci-fi touch theremin), Buzz Box (a 1970s pen organ) Chroma Sampler
(a pocket sampler and voice changer), Pipe Rig (a plastic-pipe techno drum machine)
and Neon Keys (an 80s synth with keys that light up, added 27 December 2026). They live in their own public repo,
jamesbell2021/free_music_makers, served at
https://jamesbell2021.github.io/free_music_makers/ (bit-pocket/,
jingle-bits/, grave-bits/, astro-theremin/, buzz-box/, chroma-sampler/, pipe-rig/ and synth-80s/ under it). The front page has a "Make your own game music"
section (#music, between Silly stuff and About; styles in the MAKE GAME MUSIC
block at the end of site.css) whose cards and pictures point there, and a
footer link. Every page's menu (index, games, about) has a highlighted pink
"♪ Free Music" button (class nav-music, styles at the end of site.css) that
jumps to #music; a small spacing rule there keeps the games page menu on one
line between 1241px and 1420px. bit-pocket/ and jingle-bits/ here are only redirect pages, so
links shared before the move still work.

SPECTRUM LOADING INTRO (added 17 November 2026): spectrum-intro.js plays a ZX
Spectrum tape-loading screen over the front page, once per browser visit (about
11 s; first tap turns the tape sound on, second tap or any key skips; never for
reduced-motion users). LOAD "" is typed, red/cyan pilot border, "Program:
3BL_INDIE" and "Bytes: LOADSCREEN" headers, then a real 6912-byte SCREEN$ loads
in Spectrum memory order under blue/yellow stripes, colours last.
  - The picture: brand/3bl_loading.scr (preview brand/3bl_loading_preview.png),
    built by brand/make_loading_scr.py from brand/loading_scr_panels.json (four
    game shots converted to Spectrum colours around the logo). The .scr is also
    embedded in spectrum-intro.js as base64, so after rebuilding it, paste the new
    base64 (base64 -w0 brand/3bl_loading.scr) into SCR_B64.
  - To watch it again: gamesdevni.site/?intro   To skip: ?nointro
  - It is loaded by the first line inside <body> of index.html only.

PLANKS & POWDER (added 17 November 2026, release day): out now on the
Microsoft Store (https://apps.microsoft.com/detail/9MZSC0GF71BP). The front
page has a news card (#planks, second in Latest news, with the 37-second
trailer video/planks_and_powder_trailer.mp4, 6 MB, and its poster), a card
first in the "More from 3BL" grid and in games.html's header grid (thumbnail
screenshots/pp_broadside_thumb.jpg), and a link at the top of the More Games
menu on both pages. Wee Man's news card moved into "More news". The game
counts went from twenty-two to twenty-three. Bolts & Boulders' news card
got its Store trailer too (video/bolts_and_boulders_trailer.mp4, with poster).

SLEIGH THE SLOPES (added 7 December 2026): the fifth free Christmas present (card
#xmas-ski, "Present no. 5 · for the ski trip", last in the Christmas section; the
section's eyebrow and intro now say five presents). A browser ski game, one file:
sleigh-the-slopes/index.html (rebuilt from the "Alpine Slalom & Krampus" prototype).
Santa / Elf / Rudolph / Snowman, three seeded slopes (Nursery Slope, Reindeer Run,
Krampus Couloir at night), presents, candy-cane gates with combos, Christmas pudding
turbo, snowmen, Krampus who steals half your presents and drops them back if you bonk
him into a tree, a ghost of your best run, stars and a top-5 Hall of Fame per slope
(all saved in the browser). Music is Jingle Bells, We Wish You a Merry Christmas and
Deck the Halls (public domain) played in code with sleigh bells.
  - Works offline: sw.js caches the game and manifest.webmanifest lets it go on the
    home screen. After changing any file in the folder, bump VERSION in sw.js.
  - iPhone audio: sound unlocks on the first tap, plays with the silent switch on
    (navigator.audioSession 'playback' plus a looping silent <audio>), and wakes up
    again after the phone has been locked.
  - The font is Press Start 2P (SIL OFL, licence in fonts/OFL.txt), served locally.
  - Card picture: sleigh-the-slopes/thumb.jpg. Test helpers: ?slope=2 and ?char=1.
  The card goes when the whole Christmas section comes down on 7 January; the game
  itself stays at gamesdevni.site/sleigh-the-slopes/.

CHRISTMAS 2026 (added 12 November 2026; replaced by the New Year look on 27
December, see the top of this file. This and the notes on each present below say
how it was): the front page opened with
"Happy Christmas from 3BL" (#christmas, just under the menu) and our
browser game A Timeless Christmas Tree. The game's web build lives in
christmas/ (copied from the docs/ folder of the timeless-christmas-tree-
repo, about 38 MB) and only loads when someone presses Play; phones go
straight to christmas/index.html full screen. The section takes itself down
on Twelfth Night: a script right after it removes it from 7 January 2027.
To change the date, edit END in that script; to update the game, copy the
new docs/ files over christmas/. After Christmas you can delete the
section, its script, the CHRISTMAS block at the end of site.css and the
christmas/ folder.
The Christmas song (video/the_roads_that_we_shared.mp4, 3 min, with its
poster) is the first card in Latest news; Kaiju Coast moved into "More
news" to keep four cards on show. Pressing Play on the Christmas game
pauses the song.

LAVA RAID (added 18 November 2026): the third free present (the Christmas
tree is a site feature, not one of the presents; the cards are labelled
Present no. 1, 2 and 3). An original 1980s LCD handheld game in one file,
lava-raid/index.html: the handheld is HTML/CSS, the LCD is SVG built by the
script (every segment is a <g class="seg">, lit with .on). Fills the screen
on a phone held sideways; Full screen button; best score kept in the
browser. Card #xmas-lava on the front page, picture lava-raid/lava-raid.jpg.
Nothing to download, so it has no closing date of its own.

VOXEL JOUST (added 2 December 2026): the fourth free Christmas present (card
#xmas-joust, "Present no. 4 · for your LAN party", after Lava Raid in the
Christmas section; the section's eyebrow and intro now say four presents).
A 3D voxel take on Joust for up to 20 players on a home network, bots to fill
seats, and a Steal Santa's Presents mode (game repo jamesbell2021/joust-, Godot
4.5). Its own page is voxel-joust/index.html (fonts copied from
christmas-day-party/ so it stands alone). Downloads in voxel-joust/downloads/:
VoxelJoust_Windows.zip (36 MB, one .exe) and VoxelJoust_Linux.tar.gz (29 MB),
exported from the game repo (Project > Export, presets "Windows Desktop" and
"Linux"); to update, export again and replace these two files. The page's
Android button says "on its way": when there's an APK, put it in downloads/
and turn that <span class="btn soon"> into a link. Pictures in voxel-joust/img/
are real game frames; img/voxel-joust-30s.mp4 is the TikTok clip at 720x1280.
Updated 2 December 2026 (second version: new menu, Sky Islands map, ragdolls,
crown, score table and match report): downloads replaced, an "Updated" note
on the gift tag, and new "Two worlds" and "The fun bits" sections. The
download links carry ?v=2 so browsers fetch the new files; bump it on the
next update.
The downloads have no closing date. The front-page card goes when the
Christmas section comes down on 7 January; to keep the game on the site
after that, add it to games.html. To remove it, delete the card and the
voxel-joust/ folder.

CHRISTMAS DAY PARTY (added 18 November 2026): the second Christmas present, the
family game show (repo jamesbell2021/family-game-night). Its own page is
christmas-day-party/index.html, styled as a 1980s Christmas TV listing. The
hero picture is the game on a drawn 1980s telly (img/tv-lobby.jpg and
tv-reveal.jpg, made with a Python script from game screenshots); the other
screenshots sit in CSS wood-effect tellies (fonts copied from carpet-grand-prix/
so it stands on its own). Downloads in christmas-day-party/downloads/: a
single program with no install, Windows zip 24 MB, Linux and Steam Deck
tar.gz 29 MB. To update them, run tools/make_downloads.sh in the game repo and
copy the two files from its dist/ folder over these.
Updated 26 December 2026 (second version): Million Pound Pudding and Deal or
Humbug!, The Big Money Night (both in a row), and start.sh for the Steam Deck.
The page got an "Updated" note, a section on the two games and Steam Deck
steps. Third build the same day: a clear warning when the computer isn't on the
Wi-Fi or the game is started twice. The download links carry ?v=3 so browsers
fetch the new files; bump it on the next update. The page swaps its
buttons for a thank-you from 6 January 2027 (END in its script), and its
front-page card (#xmas-party, under Carpet Grand Prix) goes when the whole
Christmas section comes down on 7 January. To remove it for good, delete the
card and the christmas-day-party/ folder.

CARPET GRAND PRIX (added 12 November 2026): a second Christmas present, a
free download until Christmas Day. Its page is carpet-grand-prix/index.html
(gamesdevni.site/carpet-grand-prix/, early-80s styling, its own fonts in
carpet-grand-prix/fonts/) with the Windows zip and Linux tar.gz in
carpet-grand-prix/downloads/ (about 61 MB together). The front page's
Christmas section has a card linking to it (#xmas-gift). From 26 December
2026 the page swaps its download buttons for a thank-you and the front-page
card removes itself (END in the page's script; the date in the Christmas
script on index.html). The files were deleted on 27 December 2026; they're in the
repo's history at commit 6698254 if they're ever wanted (put them back in
downloads/, take "over" off the tag in the page and change END). To update the game, replace the two downloads
with new builds from the cars repo (export presets "Windows Desktop" and
"Linux", packaged with READ_ME.txt and the font licences).

SILLY STUFF (added 12 November 2026): daft things made for fun for the
kids. The front page has a "Silly stuff" section (#silly, just before "More
from 3BL"), linked from the top of the More Games menu on both pages, with
its styles in the SILLY STUFF block at the end of site.css. Each silly thing
lives in its own folder under silly/; to add one, copy the .silly-card in
the section and point it at the new folder.
  silly/costa-chaos/  Costa Chaos!: Lookee Lookee Tycoon and Zero Star Hotel
              (both from the Animation- repo) on one page with an intro
              screen to pick between them. Both are Godot 4.3 web exports and
              share one copy of the engine (engine.wasm/.js/.audio.worklet.js,
              about 35 MB); each game is just its data pack, lookee.pck and
              hotel.pck. To update a game, export it for Web in Godot 4.3 and
              copy its index.pck over the matching .pck (notes at the top of
              silly/costa-chaos/index.html). Direct links: #lookee or #hotel.

  silly/sugar-spell/  Claire's Sugar Spell (added 4 December 2026; the folder keeps the old
              name so the link does not change): a 5-letter word game, one
              self-contained index.html (about 95 KB, no images, fonts or sound files; all
              sound is synthesised with the Web Audio API). 3 lives per round, the first
              2 guesses are free, then each wrong word costs a life (this is the
              difficulty setting: CONFIG.freeGuesses in the script, set to 0 for the
              strict "every wrong word costs a life" rule, which only allows 3 guesses).
              Candy theme most of the year; the Christmas peppermint theme switches on
              automatically 1-31 December (CONFIG.christmas at the top of the script), and
              a header button cycles candy > Christmas > diet cola (a red/silver/black
              fizzy look with bubbles, bottle-cap lives and its own tune, made for Claire;
              deliberately generic, no brand name, logo or font). The cola choice is
              remembered on that device, so it can be bookmarked; ?theme=cola forces it.
              Word lists (about 950 answers, 6,000
              accepted guesses) are the ANSWERS / EXTRA_GUESSES strings in the script.
              Test links: ?theme=xmas, ?theme=candy, ?theme=cola, ?word=candy. To embed it on another
              page:  <iframe src="silly/sugar-spell/" style="width:100%;height:100dvh;border:0">
              Background music is a synthesised loop with its own on/off button (candy tune
              in candy mode, Jingle Bells in Christmas mode, a funky bubble groove in cola; loudness is MUSIC_VOL in the
              script, and the tunes are the SONGS tables). thumb.jpg is the card picture,
              share.jpg the link preview.

  silly/nasty-floaters/  Nasty Floaters (added 7 December 2026): a 20-player LAN pirate
              battle made for the games class (Godot 4.3, from the Animation- repo, folder
              nasty-floaters/). Unlike the others it doesn't play in the browser: the page
              is a download page in the voxel-joust style, so its card is first in the
              section and its button says Download. downloads/ holds
              NastyFloaters_Windows.zip and NastyFloaters_Linux.tar.gz (each a single
              program plus HOW_TO_PLAY.txt; built by that repo's GitHub workflow, artifacts
              nasty-floaters-windows / -linux) and NastyFloaters.apk (the Android app, signed
              with a private key that isn't in either repo: phones only accept an update
              signed with the same key). To update: copy the new builds over them and
              bump the ?v= number on all three download links so browsers fetch the new one.
              img/ holds the screenshots, thumb.jpg the card picture. Fonts: DotGothic16
              (the game's font, cut down to Latin letters as a woff) and VT323; licence in
              fonts/OFL.txt.

  daddys-tales/  Daddy's Tales (added 12 November 2026): James's 24 bedtime
              stories for Aaron and Connor as a page-turning pop-up book. One
              self-contained page (index.html, about 0.5 MB); thumb.jpg is the
              card picture, share.jpg the link preview, icon.png the iPhone
              home-screen icon. Its card sits in the Silly stuff section like
              the others, but it lives in its own top-level folder:
              gamesdevni.site/daddys-tales/. To change a story or a picture,
              see daddys-tales/src/README.txt.

TWO PAGES (since 15 October 2026):
  index.html  Forged in Formation (the Steam wishlist page), Defend the
              Drift, The House Is Haunted (#haunted, out now in early
              access on itch.io since 21 October 2026: its vertical reel,
              itch.io buy widget (project 5197583) and screenshots hih_*), then one "More from
              3BL" strip (#itch): a grid of fifteen
              small cards, one per itch.io game, newest first. No trailers or
              buy widgets there, so the front page stays quick.
  games.html  The fifteen itch.io games in full, newest first: each one's trailer,
              buy widget and screenshots, under the same card grid.
  site.css    Every style for both pages (the palette is at the top).

Adding a new itch.io game: put its full section at the top of games.html's
list (copy one, renumber the eyebrows 01, 02...), and add a card to BOTH card
grids - the one in index.html's #itch strip and the one in games.html's header
(copy a <div class="game-card"> block: its colour, thumbnail, one line and
platforms). Add it to the "More Games" menu on both pages too.

The itch.io sections described further down this file now live on games.html.
Total about 63 MB, of which the trailer is 28 MB (1080p, starts playing
before it has fully downloaded), Defend the Drift's teaser 22 MB, The House
Is Haunted's reel about 9 MB and the 2 Player Battle loop 2 MB. The House Is
Haunted's reel is made in its own repo (Belfast-Haunting: ./make_reel.sh);
the copy here is re-encoded smaller for the web.

When the Steam store page is live, open index.html, find this near the
bottom and fill in the two lines:

    var STEAM_URL = "";      e.g. "https://store.steampowered.com/app/1234560/Forged_in_Formation/"
    var STEAM_APP_ID = "";   e.g. "1234560"

Every "Wishlist on Steam" button then links to the store page, and Steam's own
wishlist widget appears in the Wishlist section. Until then the buttons read
"Coming soon to Steam".

Hosted on GitHub Pages (repo jamesbell2021/gamesdevni-site) at
https://jamesbell2021.github.io/gamesdevni-site/ - push to main and the site
updates in a minute or two. gamesdevni.site redirects here with a Cloudflare
Redirect Rule; the Raspberry Pi behind the domain is left as it was.

Adding a screenshot: put the full-size image and a 960px-wide _thumb copy in
screenshots/, then copy one of the <button class="shot"> lines in the
Screenshots section.

The 2 Player Battle loop (video/two_player_battle.mp4, 23.6 s, muted) and the
battle_*.jpg screenshots were re-taken on 11 October 2026, from the game repo's
takes: a computer battle on the River (Tools/trailer/takes/stills/battle_river.mp4,
Tools/trailer/stills_shots.json), the commander's ring and fall
(gameplay/commander_down.mp4) and the keg chain (renders/Keg_Chain.mp4), cut
with ffmpeg.

The trailer since 16 November 2026 is the full Steam cut James approved that
day, 84 seconds, with the new skirmish in it (the redcoat ship, the pikes, the
charge): ~/Videos/Forged_in_Formation_Steam_Trailer_2026-11c.mp4, cut in the
game's repo from Tools/trailer/edit_steam2026c.json and re-encoded for the web
in two passes at 2.7 Mbit/s (30 MB). The site and the Steam page show the same
trailer. The poster is unchanged (the Hundred Charge). The 30-second cut it
replaced is still video/forged_in_formation_30s.mp4, for social posts. The
paragraph below describes October's trailer and screenshots.

Sources: the trailer is the cut of 11 October 2026,
Tools/trailer/Forged_in_Formation_Trailer.mp4 in the game's repo (recorded in
the game by Tools/trailer/record_trailer.sh, cut by assemble.py from edit.json,
re-encoded for the web at 2.4 Mbit/s): quicker than the 7 October one - a cold
open on a keg going up, the squad cheering the gun into battery, water
splashing round wading feet, and a montage a beat a cut into the name. Every
Forged in Formation screenshot was re-taken the same evening, same names, from
the trailer's takes and Tools/trailer/stills_shots.json's own, and the level
views from Tools/steam/photos (Tools/steam/photos.sh); one is new,
the_squad_cheers. The poster is the squad cheering. The copy matches
docs/STEAM_STORE_PAGE.md.

Defend the Drift's teaser (video/defend_the_drift_teaser.mp4 and its poster) is
cut by Tools/film/cut.py --web in the DefendTheDrift repo, from the shots
Tools/film/film.sh films in the engine (see that repo's docs/HANDOVER.md,
"Filming the trailer").

Victory By None (on itch.io since 12 October 2026, Windows and Android,
https://gamesdevnisite.itch.io/victory-by-none) has its own section, #vbn,
after Cyber Vikings. Its trailer (video/victory_by_none_trailer.mp4,
poster video/victory_by_none_poster.jpg) and the four vbn_*.jpg screenshots were
made on 12 October 2026 from the game itself: the Godot project films a scripted
pass and play war with Movie Maker (tools_trailer/trailer.gd) and
tools_trailer/assemble.py cuts it with the title cards and the game's music.
The section links to the itch.io page and embeds itch.io's buy widget
(Distribute tab on itch.io, project 5144407, coloured to match the section).
The widget is 552px wide, so on screens under 600px a plain "Get Victory By
None on itch.io" button shows in its place.

Angry Old Men (on itch.io since 12 October 2026, Windows and Android,
https://gamesdevnisite.itch.io/angry-old-men) has its own section, #aom, after
Victory By None. Its trailer (video/angry_old_men_trailer.mp4, poster
video/angry_old_men_poster.jpg) and the four aom_*.jpg screenshots come from the
game itself: tools_shots/trailer.gd films a scripted game with Movie Maker and
tools_shots/assemble.py cuts it. The section embeds itch.io's buy widget
(project 5145474); on screens under 600px a "Get Angry Old Men on itch.io"
button shows in its place.

Neon Mega Tank (coming soon, Android) has its own section, #nmt, after Pultz.
Its trailer (video/neon_mega_tank_trailer.mp4, poster
video/neon_mega_tank_poster.jpg) and the nmt_*.jpg screenshots were filmed in
the game on 13 October 2026: the Godot project's tools/trailer/record.sh films
each shot with Movie Maker (tools/trailer/director.gd) and
tools/trailer/assemble.py cuts them with neon title cards and the game's own
chiptune (repo jamesbell2021/Animation-, folder neon-mega-tank). When it goes
on sale, swap the section's "Coming soon" pill for a link like the other
games' and add the store's widget.

The game can be played in Japanese (a LANGUAGE button on its title menu), so
the Neon Mega Tank section ends with a "日本語でも遊べる / Also in Japanese"
sub-gallery of four nmt_ja_*.jpg screenshots (title menu, a wave banner, the
boss fight and game over), taken on 13 October 2026 with the game switched to
Japanese and its phone controls on.

GEODE (version 1.0, December 2026, $9.99 on
https://gamesdevnisite.itch.io/geode for Windows, Linux and Android) has its own
page, geode.html, a strip under the front page's hero (#geode, because every GEODE
video ends on gamesdevni.site), the first card in both grids and a short #geode
section on games.html. The words come from itch/description.html in the repo
jamesbell2021/geode; the geode1_*.jpg pictures and the video/geode_*.mp4 loops come
from its itch.io kit, and video/geode_trailer.mp4 is the YouTube trailer, made smaller.
When the front page needs its space back, delete the geo-strip section.

Rust & Iron: Vertical Decay (on itch.io since October 2026, Windows, Linux
and Android, https://gamesdevnisite.itch.io/rust-and-iron) has its own
section, #ri, at the top of games.html, and a card in both grids (it carries
the "New" tag now, moved from Geode). Its trailer (video/rust_and_iron_trailer.mp4,
poster video/rust_and_iron_poster.jpg) is the 16:9 release advert, re-encoded
for the web at about 3 Mbit/s: the Godot project films it with Movie Maker
(promo/advert.gd) and promo/make_advert.sh mixes it with its music bed (repo
jamesbell2021/rust-and-iron). The eight ri_*.jpg screenshots are the game's
own showcase renders (tests/showcase.gd in that repo). There's no itch.io buy
widget yet, only a "Get Rust & Iron on itch.io" button: when you want the
widget, take the project number from itch.io (Edit game > Distribute > Embed
game) and copy Geode's <div class="geode-buy"> block into the section (as
ri-buy, with the colours bg 04070f, fg e6f8ff, link 19E6FF, border 12324a).

Rig-Down (on itch.io as of November 2026, Windows, Linux and Android,
https://gamesdevnisite.itch.io/rig-down) has its own section, #rd, at the top
of games.html, and a card in both grids. Its words and the eight rd_*.jpg
screenshots come from the game's own itch.io kit (repo jamesbell2021/rig_down,
folder itch/: text/page-description.md and screenshots/). There's no trailer on
the site yet: the video slot is a muted 15-second loop (video/rig_down_loop.mp4,
poster video/rig_down_loop_poster.jpg) cut with ffmpeg from the four GIFs in
itch/gifs/. When the trailer is on YouTube, swap the <video> for an iframe like
Geode's. There's only a "Get Rig-Down on itch.io" button, no buy widget.

Kaiju Coast (on itch.io as of November 2026, Windows and Linux,
https://gamesdevnisite.itch.io/kaiju-coast) has its own section, #kc, at the
top of games.html, and a card in both grids (it and Rig-Down carry the "New"
tag). Its words, trailer, poster and the eight kc_*.jpg screenshots come from
the game's own launch kit (repo jamesbell2021/Animation-, branch
claude/vector-tower-defence-kaiju-jdvjur, folder kaiju-coast/launch:
itch-page.md and out/). The trailer (video/kaiju_coast_trailer.mp4, 75 s) is
out/kaiju_coast_trailer.mp4 re-encoded for the web at about 3 Mbit/s; the
screenshots are out/screenshots/ 01, 03, 04, 06, 07, 09, 10 and 11, cut down to
1280x720 with 960px thumbs. There's only a "Get Kaiju Coast on itch.io" button,
no buy widget.

ESCAPE FROM EAST BELFAST (silly/escape-from-east-belfast/, added 12 November 2026)
ZX Spectrum style 4-player co-op brawler (Renegade / Streets of Rage): fight from Dundonald to the city centre in 5 levels (Dundonald, The Moat, Comber Greenway, Connswater, City Centre), each with a boss. One file, no libraries; all pictures and sound are drawn and synthesised in code, thumb.jpg is the card picture. Up to four players on keyboards (arrows + Z X C V B; WASD + F G H T Y), gamepads (a pad joins by pressing a button) or touch; unused mates are CPU. Add ?level=N (1-5) to start on a later level, ?demo=1 to watch four CPU mates play. Tunes: THEMES in the script.

THE SILLY SESSION (silly/silly-session/)
One-file rhythm game, no libraries; all sound is synthesised in code. Bob Piper (the wee man) swaps instruments each round (bodhran, whistle, fiddle, banjo, accordion). Three tunes, easy to tough (SONGS array at the top of the script): The Mountains of Mourne (3/4), She'll Be Coming Round the Mountain (4/4), then Bob Piper's Jig (fast, dense). Melodies charted from sheet music supplied by James (Mourne 6/8 in G on a 16th grid; Mountain 2/4 in G). Add a tune by adding a SONGS entry. ?song=N (0-2) starts on that tune. Test with ?auto=1 (plays itself) and ?stage=N (0-5).
