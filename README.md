# Play to sheet music

Play a melody on any instrument and this web app writes it out as sheet music. It runs entirely in your browser: no audio leaves your device.

Open the site on your phone and choose **Add to Home Screen** (Safari share menu on iPhone, or the ⋮ menu in Chrome on Android) to install it as an app.

It hears melodies and chords: chord detection uses Spotify's [Basic Pitch](https://github.com/spotify/basic-pitch-ts) model (Apache-2.0, see `basic-pitch-LICENSE`) running on your device with TensorFlow.js. Notation is drawn with [abcjs](https://github.com/paulrosen/abcjs) (MIT, see `abcjs-LICENSE.md`).
