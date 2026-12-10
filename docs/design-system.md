# Handbrake Hero

Handbrake Hero is a cel-shaded, lo-fi 1990s rally arcade racer: one endless road, checkpoint to checkpoint against the clock, with a co-driver shouting the corners. This system is the look and feel of the game at https://handbrakehero.com, in the 3D world and in the UI on top of it.

## Content fundamentals
- Voice: loud arcade cabinet, a rally co-driver at speed. Short, imperative, ALL CAPS: `HAIRPIN LEFT`, `KEEP IT STRAIGHT`, `TIME UP!`, `TRY AGAIN`.
- Pace notes follow rally grammar: severity word, direction, optional warning. `HARD RIGHT`, `LONG MEDIUM LEFT`, `CHICANE LEFT RIGHT`, `FLAT OUT 230 M`, `JUMP`, `TRAFFIC LEFT`, `ROCK CENTRE`, `CHECKPOINT 3`. Distance in metres sits at the right, rounded to 10.
- Numbers are the hero: the clock and speed are the biggest type on screen.
- No sentences on the HUD. Card paragraphs may use sentences, set upright in body type.

## Visual foundations
- **Flat fills and hard ink.** Every shape is a flat colour with an `ink-solid` outline (3px in UI, one low-res pixel in the 3D world). Shadows are hard offsets (`shadow-hard`), never blurred. No gradients in UI. The sky is the only banded gradient (6 steps).
- **Cel shading.** 3D surfaces use a 4-step toon ramp (luminance 78, 135, 205, 255) with nearest filtering, one directional light plus ambient, per-landscape light colour. No shadow maps: the car gets a flat blob shadow.
- **Ink outlines in 3D.** Inverted-hull outlines on cars, props and signs, constant one internal pixel wide, fading into the fog colour with distance. The ground and road are not outlined; the road carries its own ink edge strips.
- **Lo-fi.** The world renders at low resolution (about 520 pixels on the long side, never less than 2x) and is scaled up with `image-rendering: pixelated`. Chunky low-poly props: cones, boxes, squashed icospheres. Faceted ground, one colour per triangle with a few percent of brightness jitter.
- **Wood and rally edge.** A wooden fence (posts, two rails, one painted cream every other segment) lines both sides of the road, hay bales and crowds at hairpins, chevron boards on the outside of bends, red and white kerbs on corners, a checker line and arch at every checkpoint.
- **Landscapes.** Five palettes cycle after each checkpoint: desert, pine forest, alpine, sunset coast, neon night. Sky, fog, light, ground, mountains and clouds all change together. Only the signal colours (yellow, red, blue) stay fixed.
- **Motion.** Stepped, never eased: `steps(4)` for slide-ins, `steps(8)` for the pop of a message. Speed lines are short cream strokes at the screen edge above 138 km/h.
- **Camera.** Single chase view, 12 m behind and 4.5 m above the car at rest, pulling out and widening the field of view with speed.

## Iconography
Small SVG glyphs, 32 by 32, drawn as 4px strokes in `signal-yellow` with a filled arrowhead: bends (easy, medium, hard), a U-turn for hairpins, a ramp for jumps, a straight arrow for flat out, a checker flag for checkpoints, and a red triangle for hazards. Left versions are the right glyph mirrored. No emoji, no icon fonts.

## Controls (touch, mobile first)
Steering wheel at bottom left, brake and gas pedals at bottom right, nothing else. A long press on the brake pulls the handbrake. Pedals are `radius-lg` blocks with `border-thick` and `shadow-hard`; they sink 4 by 5 px when pressed.

## Using the tokens
Always reference tokens, never raw hex, except where a token is documented as fixed (`ink-solid`, `cream-solid`). Text on `signal-yellow` is `ink-solid`. Text on `signal-red` is `cream-solid` at 24px and up only. Components in this system: HudBox, PaceNote, Pedal, Button, Card.
