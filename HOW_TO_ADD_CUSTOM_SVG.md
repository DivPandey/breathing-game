# How to Add Your Custom Lung SVG

## Option 1: Replace Paths Directly (Easiest)

1. Open `src/components/LungsAnimation.tsx`
2. Find the two `<motion.path>` elements with `id="left-lung"` and `id="right-lung"`
3. Replace the `d` attribute with your SVG path data

**Example:**
```tsx
<motion.path
  id="left-lung"
  d="YOUR_LEFT_LUNG_PATH_DATA_HERE"  // ← Replace this
  fill="url(#lungGradient)"
  stroke="rgba(255, 255, 255, 0.4)"
  strokeWidth="2.5"
  opacity={glowOpacity}
  filter={phase === 'hold' ? 'url(#glow)' : 'none'}
  transition={{ duration: 0.3 }}
/>
```

## Option 2: If You Have a Complete SVG File

1. Place your SVG file in `public/lungs.svg` (or any name)
2. Open your SVG file and:
   - Find the paths that represent the left and right lungs
   - Add `id="left-lung"` to the left lung path
   - Add `id="right-lung"` to the right lung path
   - Make sure they have `fill="url(#lungGradient)"` (or we'll add it)
   - Copy the path data (`d` attribute)

3. Then use Option 1 to paste the paths into `LungsAnimation.tsx`

## Option 3: If You Have an SVG with Multiple Elements

If your SVG has more than just the two lung paths (like trachea, bronchi, etc.):

1. Copy all the elements from your SVG
2. Replace the entire content inside the `<svg>` tag in `LungsAnimation.tsx`
3. Make sure:
   - Left lung path has `id="left-lung"`
   - Right lung path has `id="right-lung"`
   - Both use `fill="url(#lungGradient)"`
   - Both use `motion.path` component (or wrap with `motion.` prefix)

## Important Requirements

✅ **Required:**
- Left lung path MUST have `id="left-lung"`
- Right lung path MUST have `id="right-lung"`
- Both must use `fill="url(#lungGradient)"` for color animation
- Use `<motion.path>` (not just `<path>`) for animations

✅ **Optional but Recommended:**
- Add `stroke="rgba(255, 255, 255, 0.4)"` for outline
- Add `strokeWidth="2.5"` for visible outline
- Add `opacity={glowOpacity}` for hold phase effect
- Add `filter={phase === 'hold' ? 'url(#glow)' : 'none'}` for glow

## What Animations Will Work Automatically

Once you add your paths with the correct IDs and fill:

1. **Scale Animation**: Lungs will expand (1.07x) during inhale and contract during exhale
2. **Color Fill**: Gradient will fill from bottom to top during inhale, drain during exhale
3. **Glow Effect**: Lungs will glow during the hold phase
4. **Smooth Transitions**: All animations use smooth easing curves

## Example: Converting Your SVG

If your SVG looks like this:
```svg
<svg viewBox="0 0 512 512">
  <path d="M100,100 L200,200..." fill="#3AE374" id="left"/>
  <path d="M300,100 L400,200..." fill="#3AE374" id="right"/>
</svg>
```

Convert to:
```tsx
<motion.path
  id="left-lung"  // ← Changed from "left"
  d="M100,100 L200,200..."
  fill="url(#lungGradient)"  // ← Changed from solid color
  stroke="rgba(255, 255, 255, 0.4)"
  strokeWidth="2.5"
  opacity={glowOpacity}
  filter={phase === 'hold' ? 'url(#glow)' : 'none'}
  transition={{ duration: 0.3 }}
/>
<motion.path
  id="right-lung"  // ← Changed from "right"
  d="M300,100 L400,200..."
  fill="url(#lungGradient)"  // ← Changed from solid color
  stroke="rgba(255, 255, 255, 0.4)"
  strokeWidth="2.5"
  opacity={glowOpacity}
  filter={phase === 'hold' ? 'url(#glow)' : 'none'}
  transition={{ duration: 0.3 }}
/>
```

## Need Help?

Just paste your SVG code here and I'll help you integrate it! 🚀


