# Haptic Video

Haptic Video is a project I developed for Android devices to
create a more immersive experience when watching videos. It
was inspired by the [F1 The Movie: Haptic Trailer](https://tv.apple.com/hu/clip/haptic-trailer/umc.cmc.5834l80x7lpxvb1wqiz7uvgj7) from Apple
TV.

The goal here is to use haptic vibrators and sync them up with
video and audio. By tweaking the intensity of the vibrations, we
can create a more immersive experience.

To get this project off the ground, we really need to develop some
specialized software that can sync haptic feedback with AV
playback. Plus, keep in mind that the user experience is going to
vary depending on the smartphone brand. Some of the APIs we’ll
be using will only be accessible on higher-end devices.

I've put together a basic prototype using the built-in Web API in
browsers, which lets me tap into the device's haptic vibrator. To
make it work, I also designed a structured schema that outlines
the video timestamp and the duration of the haptic feedback.

### Scheme:
```json
{
    "<timestamp>": "<duration>",
}
```
Here, the timestamp and duration is represented in milliseconds.

The whole logic was put together using JavaScript. Basically,
there's a function that reads a file filled with timestamps and
haptic durations laid out in a scheme. When you start it up, a state
gets created that keeps track of whether the haptics stop because
the video is paused.

So, if the current time of the video falls between a timestamp and
that timestamp plus its duration, the device vibrates for the
specified length of time assuming that state is still false. If it turns
out that state is true, then the device will just vibrate for whatever
time is left.

And if you want to see the working prototype, you can try the
live demo at this link: [http://f1-haptic-trailer.pages.dev/](https://f1-haptic-trailer.pages.dev/).

#### Examples:
- Feeling vibrations when a gun is fired
- Experiencing haptic feedback as a vehicle drives past

### Author
- [Praveen](https://github.com/cj-praveen)

### License & Copyrights
- MIT License
- Any trailer videos used in this project are for educational purposes only and not intended for commercial use. All media assets belong to their respective owners.
