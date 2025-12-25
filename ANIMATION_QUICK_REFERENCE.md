# 🎬 Animation Quick Reference Guide

## Quick Links to Animated Features

### Visual Effects by Section

#### 🏠 Hero Section
- **Parallax**: 4-layer depth effect
- **Text**: Headline entrance animation + glow hover
- **Stats**: Staggered scale animation + hover effects
- **Button**: Continuous pulse + scale on interact
- **File**: `src/components/HeroSection.tsx`

#### 👤 About Section
- **Image**: Hover zoom + rotating rings
- **Badge**: Floating animation + rotation
- **Stats**: Icon rotation on hover
- **File**: `src/components/AboutSection.tsx`

#### 🎯 Services Section
- **Cards**: Scale lift on hover
- **Icons**: 360° rotation on hover
- **Numbers**: Vertical float animation
- **Links**: Arrow rotation animation
- **File**: `src/components/ServicesSection.tsx`

#### 💎 Products Section
- **Cards**: Scale up on hover
- **Badges**: Badge number rotation
- **Images**: Parallax + zoom effect
- **Buttons**: Pulse animation
- **File**: `src/components/ProductsSection.tsx`

#### 📋 How It Works Section
- **Steps**: Slide animation on hover
- **Icons**: Bob up/down continuously
- **Numbers**: Float with rotation
- **Line**: Scale animation on scroll
- **File**: `src/components/HowItWorksSection.tsx`

#### ⭐ Testimonials Section
- **Cards**: Entrance scale animation
- **Stars**: Staggered pop animation
- **Avatar**: 360° rotation on hover
- **Navigation**: Scale + rotate on hover
- **File**: `src/components/TestimonialsSection.tsx`

#### 🔗 Header/Navigation
- **Logo**: Continuous rotation + glow
- **Nav Items**: Staggered entrance + hover underline
- **Buttons**: Pulse animation
- **Mobile Menu**: Smooth height animation
- **File**: `src/components/Header.tsx`

---

## Common Animation Properties

### Hover Animations
```tsx
whileHover={{
  scale: 1.05,           // Zoom in 5%
  color: "#d4af37",      // Change to gold
  borderColor: "rgba(212, 175, 55, 0.5)",
  backgroundColor: "rgba(212, 175, 55, 0.1)",
  y: -5,                 // Move up 5px
  rotate: 5,             // Rotate 5 degrees
}}
```

### Tap Animations
```tsx
whileTap={{
  scale: 0.95,           // Shrink 5%
  y: 2,                  // Move down slightly
}}
```

### Transition Settings
```tsx
transition={{
  duration: 0.3,         // Animation length
  delay: 0.1,            // Start delay
  type: "spring",        // spring or tween
  stiffness: 200,        // For spring physics
  ease: "easeInOut",     // Easing function
}}
```

---

## Animation Speed Reference

### Quick (0.2-0.3s)
- Color transitions
- Button taps
- Hover reactions

### Medium (0.5-0.6s)
- Icon rotations
- Card elevations
- Border changes

### Standard (0.8-1.0s)
- Section entrances
- Slide animations
- Scale transformations

### Slow (2.5-3s)
- Pulsing effects
- Float animations
- Subtle movements

### Very Slow (20-30s)
- Background rotations
- Continuous loops
- Large shape movements

---

## Parallax Speed Multipliers

```
0.2x  = Subtle, barely visible
0.3x  = Moderate, noticeable
0.4x  = Strong, very visible
0.5x+ = Extreme parallax effect
```

---

## How to Add New Animations

### Simple Hover Effect
```tsx
<motion.div whileHover={{ scale: 1.1 }}>
  Your content
</motion.div>
```

### Scroll Parallax
```tsx
const { scrollY } = useScroll();
const y = useTransform(scrollY, value => value * 0.3);

<motion.div style={{ y }}>
  Your content
</motion.div>
```

### Scroll-Triggered Animation
```tsx
const ref = useRef(null);
const isInView = useInView(ref, { once: true });

<motion.div
  ref={ref}
  initial={{ opacity: 0, y: 40 }}
  animate={isInView ? { opacity: 1, y: 0 } : {}}
>
  Your content
</motion.div>
```

---

## Color References

| Purpose | Color | Hex |
|---------|-------|-----|
| Primary Highlight | Gold | #d4af37 |
| Secondary Color | Secondary var | Variable |
| Glow/Accent | Gold transparent | rgba(212, 175, 55, 0.x) |

---

## Performance Tips

✅ **Do**
- Use `transform` and `opacity` only
- Use `useTransform` for scroll animations
- Implement staggered animations
- Test on mobile devices
- Use reasonable parallax speeds

❌ **Don't**
- Animate width/height directly
- Animate left/top/right/bottom
- Create too many simultaneous animations
- Use slow transition durations
- Animate on every scroll event

---

## Debugging Animations

### Animation Not Playing?
1. Check `animate` prop is set
2. Verify `useInView` ref attached
3. Check console for TypeScript errors
4. Verify Framer Motion imported

### Animation Stuttering?
1. Open DevTools Performance tab
2. Check for jank in rendering
3. Reduce parallel animations
4. Check for non-GPU properties

### Performance Issues?
1. Reduce parallax speeds
2. Limit animation complexity
3. Use `will-change` CSS carefully
4. Test on target devices

---

## File Locations

```
src/
├── hooks/
│   └── useParallax.ts        ← Custom animation hooks
├── components/
│   ├── Header.tsx             ← Navigation animations
│   ├── HeroSection.tsx        ← Parallax effects
│   ├── AboutSection.tsx       ← Image animations
│   ├── ServicesSection.tsx    ← Card effects
│   ├── ProductsSection.tsx    ← Product animations
│   ├── HowItWorksSection.tsx  ← Timeline animations
│   └── TestimonialsSection.tsx ← Carousel effects
├── animations.css             ← CSS keyframes
└── main.tsx                   ← Entry point
```

---

## Testing Animations

### Visual Testing
```bash
npm run dev
# Visit http://localhost:5173
# Scroll and interact with page
# Check animations smooth
```

### Performance Testing
```
1. Open DevTools (F12)
2. Go to Performance tab
3. Start recording
4. Scroll page and interact
5. Check FPS indicator (should be 60fps)
```

### Accessibility Testing
```
1. Settings → Accessibility → Motion
2. Set "Reduce Motion" to ON
3. Verify animations still work
4. Check no flashing or seizure risks
```

---

## Common Issues & Solutions

### Issue: Animation lag on mobile
**Solution**: Reduce parallax speed (0.2 instead of 0.5)

### Issue: Button animation too fast
**Solution**: Increase transition duration (0.5 → 0.8)

### Issue: Animation too subtle
**Solution**: Increase scale (1.05 → 1.1) or speed

### Issue: Text hard to read during animation
**Solution**: Add `textShadow` for contrast

---

## Browser DevTools Tips

### Slow Down Animations
1. Open DevTools
2. Ctrl+Shift+P (Cmd+Shift+P on Mac)
3. Type "Rendering"
4. Find "Animations" panel
5. Adjust animation playback speed

### Pause Animations
1. Open Elements panel
2. Select animated element
3. Right-click → Break on → animation

### Measure Performance
1. Open Performance tab
2. Record user interaction
3. Look for 60fps sustained

---

## Framer Motion Docs

Quick reference links:
- **useScroll**: Detects scroll position
- **useTransform**: Maps values to animation
- **useInView**: Detects element visibility
- **whileHover**: Animation on hover
- **whileTap**: Animation on tap
- **transition**: Animation timing

---

## Version Info

- **Framer Motion**: 12.23.26
- **React**: Latest
- **TypeScript**: Latest
- **Browser Support**: Chrome 120+, Safari 17+

---

## Need More Help?

1. Check `ANIMATIONS_GUIDE.md` for full documentation
2. Review specific component source code
3. Check Framer Motion official docs
4. Test in browser DevTools

---

**Last Updated**: December 2024
**Format**: Quick Reference
**Status**: Ready to Use
