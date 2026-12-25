# Pocket worlds

**Five nine-second sci-fi shorts about tiny heroes in very big places.**

Every frame is drawn in code and every sound is synthesized. There are no samples, stock clips or camera footage.

![Posters for the five shorts](assets/og.jpg)

| Short | Story | Look |
|---|---|---|
| [Long drop](videos/1-long-drop.mp4) | A small courier steps off a ledge at the top of a city built inside a well. The seedling in the pot has one job: reach the dark at the bottom. | Cut paper |
| [Answer](videos/2-answer.mp4) | A lonely buoy sends three notes across an empty sea. The water goes completely still. Then it replies. | Engraved lines |
| [Halfway](videos/3-halfway.mp4) | A drill sets off for the center of a planet. At the very middle, something is already tapping from the other side. | Dithered pixels |
| [Fair trade](videos/4-fair-trade.mp4) | One striped pebble, four strange shopkeepers and a moon that isn’t as good as it looks. Some things are worth trading back for. | Flat shapes |
| [Night shift](videos/5-night-shift.mp4) | It has rained over the city for as long as anyone remembers. A window washer starts on the glass and finds out why. | Text characters |

## See the page

`index.html` is the landing page. Throw the stickers around, watch the shorts and jump to any moment. It has no build step.

```sh
git clone https://github.com/lana-20/pocket-worlds.git
cd pocket-worlds
open index.html
```

## Render the videos

You need Node 20.11 or later and ffmpeg with libx264.

```sh
cd studio
npm install
npm run render 3-halfway   # one short
npm run all                # all five
npm run images             # posters, stickers and the social card
```

Videos are written to `videos/`: 1080x1920, 30 fps, H.264 and AAC, normalized to about -14 LUFS.

To preview a scene live without sound, open its page with `#play` on the end, such as `studio/3-halfway.html#play`.

## How it works

| File | What it does |
|---|---|
| `studio/scenes/*.js` | One short each. `draw(t)` paints the frame for time `t`. |
| `studio/lib.js` | Easing, seeded randomness, drawing helpers and `seek(t)` |
| `studio/audio.mjs` | Synthesizes each soundtrack |
| `studio/render.mjs` | Draws each frame, pipes it to ffmpeg and adds the sound |
| `studio/images.mjs` | Makes the images in `assets/` |

Each scene starts with a `WARP` list that maps video time to story time. Edit it to retime a scene; the soundtrack follows.

Titles use fonts that ship with macOS, so they can look different on other systems.

## Credits

Stories, design, animation and sound by [Daisy Lady Bug](https://www.daisyladybug.com/).

## License

[MIT](LICENSE)
