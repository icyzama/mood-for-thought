# Motion

Motion should feel like stickers being slapped, peeled and shuffled on a board: quick, bouncy and playful, never slow or floaty. It supports the content and never blocks it.

## Rules

1. **Respect "reduce motion".** Always use the `motion-safe:` variant (for example `motion-safe:animate-pop`). Visitors who turn on reduced motion in their system settings then see the finished state with no movement. `highlight-sweep` handles this itself.
2. **CSS only.** Use the animation tokens below. No animation libraries.
3. **Short.** Entrances take 450–800ms; hover reactions take under 500ms. Only small, quiet loops repeat (blink, bob).
4. **Animate `scale`, `rotate`, `translate` and `opacity`.** They are cheap for the browser and don't move the layout. The card entrance uses `transform`, so it never fights a hover lift that uses `translate`.
5. **One intro per visit.** The logo's slap-on intro plays on the landing page only (`<SiteHeader introLogo />`), not on every page.

## Tokens

Defined in the `@theme` block of `src/app/globals.css`. Each becomes an `animate-*` class.

| Class                     | What it does                            | Where it's used                      |
| ------------------------- | --------------------------------------- | ------------------------------------ |
| `animate-slap`            | Sticker lands with a bounce and a twist | Logo intro, "page not found" sticker |
| `animate-blink`           | Eyes blink every few seconds            | `<MoodSticker blink />`              |
| `animate-wiggle`          | Quick left-right wiggle                 | Stickers and the logo on hover       |
| `animate-pop`             | Grows in from small with a bounce       | Error sticker, palette swatches      |
| `animate-bob`             | Gentle up and down loop                 | Thinking sticker while the AI works  |
| `animate-card-in`         | Card rises and fades in                 | Direction cards, staggered           |
| `animate-word-in`         | Word drops in with a slight tilt        | Rotating landing headline            |
| `animate-entrance(-late)` | Content rises and fades in              | Landing hero                         |
| `animate-on-scroll`       | Card entrance tied to scrolling         | Landing "How it works" cards         |
| `highlight-sweep`         | Highlighter sweeps in behind words      | Landing, brief and 404 headlines     |

## Staggering

To bring items in one after another, give each an `animationDelay` based on its position, for example ``style={{ animationDelay: `${index * 110}ms` }}``. Keep the total under about half a second.

## Hover lift

Cards lift and get a hard ink shadow on hover, like a sticker being picked up:

```text
motion-safe:transition-[translate,box-shadow] motion-safe:duration-200
motion-safe:hover:-translate-y-[5px] motion-safe:hover:shadow-[5px_5px_0_var(--color-ink)]
```

## Adding a new animation

Add the keyframes and an `--animate-*` token to `@theme`, document it in the table above, and use it with `motion-safe:`.

## Rotating headline

The landing headline "GOOD IDEAS START WITH A ___" cycles through short phrases every 1.5 seconds (`src/features/landing/rotating-word.tsx`). Each phrase drops in (`animate-word-in`) and sweeps in its own highlighter color, set with the `--highlight` CSS variable that `highlight-sweep` reads.

- Keep phrases at **12 characters or fewer** so they fit on one line on a 375px phone and the page never jumps.
- Screen readers always hear the first phrase ("LITTLE MESS."), not the changing ones.
- Visitors who prefer reduced motion see only the first phrase.
- Hovering the phrase holds it still so it can be read, and it pauses while the tab is in the background.
