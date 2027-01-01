# A birthday morning for Annisa

A January 2 birthday gift from Wahyu to Annisa Putri Alamsyah. Scroll to wake the panda, tap a photo, open the letter, and tap the cake or candles three times to reveal the final wish.

## Run locally

Use Node.js 24. Run `npm ci` and `npm run dev`, then visit http://localhost:3000. For production, run `npm run lint`, `npm run build`, and `npm start`.

## Personalize the gift

- **Photos** — Replace the six Unsplash samples in `public/photos/` and edit captions in `lib/photos.ts`. Tap a photo to see the full image.
- **Little things** — Edit the four notes in `lib/littleThings.ts`.
- **Letter** — Change the greeting, paragraphs, and signature in `lib/message.ts`.
- **Music** — Choose the track in `lib/birthday.ts` and put the MP3 in `public/audio/`. Playback starts automatically where allowed, or on the first tap. Use the top-right button to pause and resume.

## Animation and colors

`components/Sections.tsx` controls the story. `Stage.tsx` loads scenes near the viewport. `Scene.tsx`, `Clay.tsx`, and `Panda.tsx` handle the camera, materials, and character. The lavender paper and plum typography are styled in `app/globals.css`. The stills in `public/*.webp` appear when reduced motion is enabled or WebGL 2 is unavailable. Photos, the letter, and the cake remain interactive.
