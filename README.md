# Write That Down

Play a melody on any instrument and this web app writes it out as sheet music. It runs entirely in your browser: no audio leaves your device.

Open the site on your phone and choose **Add to Home Screen** (Safari share menu on iPhone, or the ⋮ menu in Chrome on Android) to install it as an app.

It transcribes melodies and chords with Spotify's [Basic Pitch](https://github.com/spotify/basic-pitch) model (Apache 2.0, see `basic-pitch-LICENSE`). With **Only this instrument** turned on, it also uses Google's [YAMNet](https://github.com/tensorflow/models/tree/master/research/audioset/yamnet) sound classifier (Apache 2.0, weights repacked in `model/yamnet.bin`) to leave out talking, noise and other sounds. Instrument sounds come from the FluidR3 GM SoundFont (CC BY 3.0). Notation is drawn with [abcjs](https://github.com/paulrosen/abcjs) (MIT, see `abcjs-LICENSE.md`).
