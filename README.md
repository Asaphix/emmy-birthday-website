# Emmy 16

A cinematic, responsive birthday experience built with React, Vite, TypeScript and Framer Motion.

The experience includes a cinematic ambient background, the ASAPHIX Golden Moment,
interactive appreciation cards, a friendship constellation, a Chapter 16 page-turn
experience, a hidden fictional command console, a birthday wish generator, a secret
message vault, a printable card, and a responsive photo archive with fullscreen
slideshow controls. The music studio includes playback controls, a live visualizer
when supported, and original playback-synchronized notes instead of unprovided song
lyrics.

## Development

```bash
npm install
npm run dev
```

## Production

```bash
npm run build
npm run preview
```

## Assets

- Place Emmy's photographs in `public/images/emmy/`.
- Place a licensed instrumental track at `public/audio/birthday-instrumental.mp3`.
- The music controller remains usable if the audio file is absent.
- Music begins with a six-second gradual fade-in and includes play, pause, mute,
  volume, seeking and playback progress controls.
- The flower welcome plays after the access key is accepted. A skip control keeps
  the entrance quick, and the closing section can replay it.
- The music studio never displays song lyrics; its timed notes are original text.

## Access

Use `HBD EMMY` at the entrance gate. The phrase is case-insensitive and ignores surrounding or repeated whitespace.

## Netlify

- Build command: `npm run build`
- Publish directory: `dist`
