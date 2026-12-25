# Pocket worlds

**Ten nine-second sci-fi shorts about tiny heroes in very big places.**

Polished, professional motion design, made with Claude. Every frame is drawn in code and every sound is synthesized. There are no samples, stock clips or camera footage.

**[Watch them on the live page](https://lana-20.github.io/pocket-worlds/)**, also at [daisyladybug.com/pocket-worlds](https://www.daisyladybug.com/pocket-worlds/).

[![Posters for the ten shorts](assets/og.jpg)](https://lana-20.github.io/pocket-worlds/)

▶ [Watch the 1-minute narrated demo](https://lana-20.github.io/pocket-worlds/demo/pocket-worlds-demo.mp4) · [captions](demo/pocket-worlds-demo.srt)

| Short | Story | Look |
|---|---|---|
| [Long drop](videos/1-long-drop.mp4) | A small courier steps off a ledge at the top of a city built inside a well. The seedling in the pot has one job: reach the dark at the bottom. | Soft grain and prism light |
| [Answer](videos/2-answer.mp4) | A lonely bottle sends three notes across an empty sea. The water goes completely still. Then it replies. | Glass and swirling oil |
| [Halfway](videos/3-halfway.mp4) | A drill sets off for the center of a planet. At the very middle, something is already tapping from the other side. | Polished gemstone |
| [Fair trade](videos/4-fair-trade.mp4) | One striped pebble, five quiet shopkeepers and a moon that isn’t as good as it looks. Some things are worth trading back for. | Gold leaf and mosaic |
| [Night shift](videos/5-night-shift.mp4) | It has rained over the city for as long as anyone remembers. A window washer starts on the glass and finds out why. | Isometric murals |
| [Loose thread](videos/6-loose-thread.mp4) | A rocket snags its fin on a striped planet and pulls. Row by row the planet comes undone, and someone inside is suddenly very cold. | Knitted wool |
| [Night light](videos/7-night-light.mp4) | A lamp keeper hops across a dark window, lighting one pane at a time. One round pane won’t light. It might just be asleep. | Sunlit stained glass |
| [Downhill](videos/8-downhill.mp4) | A small traveler wants the lowest point in the land. The first dip feels like the end of the road, but it’s only a dip. | Glossy layers, cut paper and fire opal |
| [Neural love](videos/9-neural-love.mp4) | One mind keeps sending sparks to another. Two fall short. The third one gets an answer. | Glowing silicone |
| [Big softie](videos/10-big-softie.mp4) | A small girl climbs a very large cat with a flower to deliver. The cat never wakes up, but it does say thank you. | Fur and soft pastels |

## The motion design

Lana directs and Claude draws. Each short goes through the same steps:

1. **Brief.** One paragraph sets the story, look, rhythm and colors.
2. **Beats.** The action is timed to the tenth of a second. A `WARP` list speeds up or slows down story time.
3. **Movement.** Easing curves give each move weight, with overshoot where something should snap.
4. **Light.** Key light, soft shadow, clear coat and metal are shaded in code.
5. **Review.** Claude studies a contact sheet of stills, Lana gives notes, and the scene is revised.
6. **Sound.** Music and effects are synthesized to match the beats, then leveled to about -14 LUFS.

The result is 270 frames per short, at 1080x1920 and 30 fps.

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
npm run all                # all ten
npm run images             # posters, stickers and the social card
npm run hills              # the painted hills behind the page footer
```

Videos are written to `videos/`: 1080x1920, 30 fps, H.264 and AAC, normalized to about -14 LUFS.

To preview a scene live without sound, open its page with `#play` on the end, such as `studio/3-halfway.html#play`.

## Test the page

The page test is driven by [Vibium](https://vibium.com), the open-source browser automation tool. It checks the images and videos, throws and taps the stickers, presses every jump button, and checks the phone layout and the text contrast in light and dark mode.

```sh
npm install -g vibium
npm test                       # tests the local index.html
npm test -- https://your-url/  # tests a deployed copy
```

Run it from the top folder of the repo. Vibium is only used for testing; the videos are rendered without a browser.

## How it works

| File | What it does |
|---|---|
| `studio/scenes/*.js` | One short each. `draw(t)` paints the frame for time `t`. |
| `studio/lib.js` | Easing, seeded randomness, drawing helpers and `seek(t)` |
| `studio/light.js` | Studio lighting for the 3D-looking scenes: beveled sheets, solid shapes, gold relief and fire opal |
| `studio/audio.mjs` | Synthesizes each soundtrack |
| `studio/render.mjs` | Draws each frame, pipes it to ffmpeg and adds the sound |
| `studio/images.mjs` | Makes the posters, stickers and social card in `assets/` |
| `studio/hills.mjs` | Sculpts, lights and paints the hills in the page footer |
| `test/page.mjs` | Tests the landing page with Vibium |

Each scene starts with a `WARP` list that maps video time to story time. Edit it to retime a scene; the soundtrack follows.

Titles use fonts that ship with macOS, so they can look different on other systems.

## Credits

Stories, design, animation and sound by [Daisy Lady Bug](https://www.daisyladybug.com/).

## License

[MIT](LICENSE)
