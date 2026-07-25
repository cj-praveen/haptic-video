# Haptic Video

An experimental project inspired by **Apple TV's F1® The Movie: Haptic Trailer**.

> Code last updated: July 27, 2025

## Demo
- [F1® The Movie: Haptic Trailer](https://f1-haptic-trailer.pages.dev/) (Android only)

## Aim
To provide an interface to create haptic effects and sync them with video playback.

## How It Works
Uses the `navigator.vibrate` API to trigger haptic feedback with custom synchronization logic for video timestamps.

## Requirements
- Android device with vibration/haptic module
- `navigator.vibrate` API browser compatibility [↗](https://developer.mozilla.org/en-US/docs/Web/API/Navigator/vibrate#browser_compatibility)

## Schema
Format for mapping video timestamps (in seconds) to vibration duration (in milliseconds):

```json
{
    "<timestamp_in_seconds>": <haptic_duration_in_milliseconds>
}
```

Example (`haptics.json`):
```json
{
    "12.1": 120,
    "12.5": 100
}
```

## Basic Usage
```html
<script src="main.js"></script> <!-- Load the script -->

<script>
const video = document.querySelector("video");

VideoHaptics(video, 'haptics.json');
</script>
```

## Author
- [Praveen](https://github.com/cj-praveen)

## License & Copyrights
- MIT License
- Any trailer videos used in this project are for educational purposes only and not intended for commercial use. All media assets belong to their respective owners.
