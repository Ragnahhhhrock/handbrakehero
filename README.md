# Handbrake Hero: Rally 90s Championship

A browser rally game (three.js, single `classic.html` (the previous version, now superseded by the Cel Edition at `index.html`)): **one seamless 4.6 km stage, no laps and no practice mode.** You race the clock from checkpoint to checkpoint, like Sega OutRun. Each checkpoint adds time, and the landscape changes behind it: Desert, then Forest, then Mountain, then a dusk Lakeside finish. Play: serve the folder (`python3 -m http.server`) and open `classic.html`.

## Driving model and driver aids
The stick (or thumb drag) sets **how hard you want to corner**, as a fraction of the grip the tyres have, rather than a raw steering angle. A controller turns that into a target yaw rate and sets the front wheels (feed-forward plus feedback), so full stick can never exceed grip and the car does not snap sideways. Previously full lock was about five times what the tyres could use at speed, which made only the first 20% of the stick usable and was the main reason the game felt unforgiving.

Three driver-aid levels, chosen on the title screen, the stage card and the pause menu (default **Relaxed**):

| Level | Road assist (neutral stick follows the road) | Corner speed | Spin protection | Handbrake |
|---|---|---|---|---|
| Relaxed | 78% | auto-lift and auto-brake to 90% of the grip profile | strong | controlled drift |
| Standard | 40% | safety net above 106% of grip profile | medium | controlled drift |
| Pro | none | none | light | raw |

- Road assist fades out as you push the stick, so you always have full authority.
- **Handbrake** (Space on keyboard; long-press brake on touch) holds a controlled drift (slip angle about 20 to 35 degrees) instead of a spin. A clean slide of 0.7 s or more pays a time bonus in Championship ("DRIFT +1.4 SECONDS").
- Walls scrub speed and push the car back parallel to the road rather than bouncing it around.

Automated checks (`bot` driving through the same inputs a thumb produces; 3 skill levels, 3 stages): with the old handling a "good" bot hit walls 7 to 20 times per stage and spun out 10 times on Desert, a novice bot 17 to 25 walls and up to 15 spins; with Relaxed aids novice bots average 0.5 to 4 wall touches per stage and no spins, and finish in 1.07 to 1.16 times the reference time.

## Rival car
A solid chase car with a red RIVAL tag runs the stage on its own pace timetable (about 84% of the safe-speed profile, with a catch-up/ease-off band so it stays in view). The HUD shows the gap in seconds under the clock and a red dot on the progress bar. The rival is solid: you can hit it and it can hit you (three-circle bodies, impulse exchange, spin, shove, camera shake and a thump). Pass it for +3 seconds (once per section) and the results card says whether you beat it.

## Controls
- **Keyboard:** arrows/WASD steer, gas and brake; Space handbrake; C camera; R back on road (-3 s); Esc pause.
- **Touch (mobile first):** a steering wheel for the left thumb (turn it, it springs back to centre), **BRAKE** and **GAS** pedals for the right thumb. No auto throttle and no handbrake button: tap BRAKE to brake, long-press it for the handbrake. Top: pause, camera and back on road. Landscape and portrait layouts, safe-area insets for notches. The game pauses if the app goes to the background.
- **Pause menu:** resume, restart stage (instant, no intro card), camera, quit.

## Keep-playing loop
- **Medals** against the stage's reference time (Bronze / Silver / Gold). Relaxed tops out at Silver; Gold needs Standard or Pro.
- **Splits:** each checkpoint shows your time against your best run.
- Run out of clock and you see how far you got (percentage and checkpoints); Try again is one tap.

## Cars
Five period cars (Impreza 555, Delta Integrale Evo 2, Escort Cosworth, Lancer Evo III, Celica ST205), modelled in Blender by `models/build_cars.py` (writes `models/cars.blend`, a `.glb` per car, and `cars.json` for the game).

Each body is lofted from cross-sections driven by side-profile and plan-view curves set to the real car's published length, wheelbase, overhangs, width and height (lowered slightly to rally ride height). The models have a proper greenhouse (raked windscreen, pillars, side and rear glass), open wheel arches with flares (box-section blisters on the Delta), and per-car details: bumpers and intakes, headlamp layout (four round lamps on the Delta and Celica), rear lights that glow under braking, bonnet scoops, vents and louvres, and each car's wing (the Escort's whale tail, the tall Impreza and Lancer wings, the Delta's roof spoiler). Smooth normals are exported per triangle corner. Wheels are built in the game: rounded tyres and multi-spoke rims in each car's colour (gold on the Impreza). The start menu shows the selected car on a turntable.

Liveries are original colour schemes in team colours, with no sponsor logos or wordmarks. Handling is tuned by feel. Engine sound is synthesised per car in the browser (flat-four burble for the Impreza, different pitch and tone for the others), with anti-lag crackle, pops and exhaust flames when you lift off the throttle; no recordings are used.

## Col de Turini
The earlier stage built from real road and elevation data is still here as `turini.html` (needs `track.json`; see `tools/` for the data pipeline). Road © OpenStreetMap contributors (ODbL), elevation EU-DEM via OpenTopoData.

## The stage: one road, four landscapes
The four old stage definitions are now *sections* of a single point-to-point road (`SECS`, laid end to end by `layRoute` in `classic.html`). `layRoute` is a seeded search over corner directions that keeps the road clear of itself. Checkpoints sit on the section boundaries; elevation and road width are blended across them. After each checkpoint the terrain colours, trees, rock banks, sky, fog and light blend into the next section's look over about 90 m, and the distant mountains rise and sink. The clock starts at about 54 s, and each checkpoint adds 53 to 70 s (reference-driver time x 1.2 plus slack).

## History
The repo began as Endless Hairpins, a single mountain pass of nothing but hairpins; that build was replaced by the Rally 90s Championship (see git history).

## Sense of speed
Top speeds are 64/58/50/45 m/s (Desert/Forest/Mountain/Lakeside), the drag model lets the cars reach about 230 km/h, and the Desert and Forest sweepers are wider so the stage averages about 140 km/h. Cues: marker posts every 10 m (red cap left, yellow right), dashed centre and edge lines on tarmac, wheel-track patches on loose surfaces. `layRoute` now insists on at least 70 m of clearance between non-adjacent road, so the road can no longer cross itself and cut terrain across the carriageway.

## Traffic
Six slower cars (about 50-62% of the safe-speed profile) are spread along the stage on alternating sides of the road. They are solid and exchange impulses with you like the rival does. They step aside for a car coming up behind them and for each other, and vanish at the finish.

## Cel Edition (the homepage, `index.html`)
Cel-shaded, chase view only, lo-fi chunky low-poly look. One endless procedural road, checkpoint to checkpoint against the clock; the landscape changes after each checkpoint (desert, forest, alpine, a **snow stage**, sunset coast, then a dark **night stage**: starfield, moonlight, and every car switches on headlights and a roof spotlight pod, with beams, glow and road light pools). Add `?night` or `?snow` to start on those stages, or `?stage=N` (0-5) for any stage.

**Road surfaces** change with the landscape and affect grip, top speed, drag, spray, tyre noise and camera rattle: **tarmac** (alpine, sunset coast; painted lines), **gravel** (desert, forest, night; no paint, two wheel ruts, dust kicked up) and **snowy gravel** (snow stage; about 60% of tarmac grip, powder spray, muffled crunch). The HUD shows the current surface under the speedo. The snow stage adds falling snow and thick fog that builds in over the 300 m before its checkpoint gate. Touch layout: wheel, gas, brake (long-press brake = handbrake). The previous version with the car picker, rival and driver-aid levels lives at `classic.html`. Design system: `docs/design-system.md`. Add `?bot` to watch the autopilot.

- **The field:** you start 15th on the grid with 14 rivals ahead. Rivals follow the road at their own pace (braking for bends, with a light rubber band), swing round slower cars, shove each other apart, and are solid against you (side hits knock them sideways, rear hits slow them). The **POS** box (top left, e.g. `7/15`) flashes green when you pass someone and red when you lose a place; the results card shows your final position. The road is clear: no rocks or other obstacles in the middle.
- **Steering:** a short wheel throw (50 degrees lock, full steering at about 30 degrees) with a boosted response curve and a tiny dead zone, more steering authority and tyre grip, faster yaw response, more road-following assist when the wheel is neutral, and an automatic corner-speed limit on non-hairpin bends (hairpins stay yours to brake and handbrake). In a keyboard-style bang-bang test driver the old build spent about 19% of frames off the road; the new build is far cleaner.
- **Handbrake prompt:** before each hairpin a big banner counts you in: `BRAKE!` (with distance), then a flashing red `HOLD BRAKE NOW!` (`HOLD SPACE` on keyboard) with the brake pedal glowing, then green `HANDBRAKE ON`, then `RELEASE`.
- **Phone audio:** the Web Audio engine/beeps and the speech voice are unlocked on the first touch (resume, iOS silent-switch workaround, speech priming), and re-resumed when the app returns to the foreground.
- **Scenery safety:** props are tracked per chunk; if road generated later passes within 9 m of any, that chunk is rebuilt without them.
- **Co-driver voice:** pace notes, `Brake`, `Handbrake now`, checkpoint and position calls are spoken with the browser's speech synthesis (en-GB male voice if available). The speaker button (top left) or `V` mutes it; the choice is remembered.
