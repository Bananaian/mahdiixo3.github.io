# Cursor and interaction review

A mouse movement on a hover-capable fine pointer above 760 CSS pixels activates the custom cursor. The dot is 7 px and the secondary ring starts at 34 px. Both ignore pointer events and assistive technology. Native behavior remains until the first rendered frame. Blur, dragging, keyboard input, scrolling, pointer exit, resize and cancellation restore it. Touch input removes the custom pointer. Reduced motion, forced colors, coarse input and unsupported CSS translation skip setup.

The browser samples the latest coordinates once per animation frame. The ring follows with time-based interpolation and stops scheduling once settled. Rectangles are read on entry and invalidated on scroll or resize. Position uses CSS translate independently of scale. Visual review caught drift on enlarged states. A subsequent browser assertion tested the settled center against the mouse coordinates within 2 CSS pixels.

- Ordinary links expand the outline. CTA and contact controls move at most a few pixels while the ring gains an orange tint. Keyboard focus remains outlined.
- The image state changes the ring shape. Body copy uses native selection. Project links extend into card gutters while titles, descriptions and technology text stay selectable. The arrow only appears over actual linked regions.
- Cards tilt by up to about 1.2 degrees per axis. Local highlights follow the pointer. The new graphics stay visible before interaction. A short directional light sweep and small image shift respond to the entry side. There is no autoplay loop.
- A live motion preference change removes listeners, decorative DOM and active styles. Document content, semantic links and the no-script navigation remain available without animation.

[Interaction checks](interactions.json) · [CTA](screenshots/magnetic.png) · [Profile tooltip](screenshots/social.png) · [Linked card](screenshots/card.png) · [Demo](screenshots/interactions.mp4)
