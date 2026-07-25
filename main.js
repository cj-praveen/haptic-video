async function VideoHaptics(videoElement, MapURL) {
    if ((videoElement && MapURL) && videoElement.tagName === "VIDEO") {
        try {
            const response = await fetch(MapURL);
            const hapticMap = await response.json();

            const hapticData = {
                entries: Object.entries(hapticMap),
                isInterrupt: false,
                last: null
            };

            if (window.navigator.vibrate) {
                setInterval(() => {
                    if (!videoElement.paused) {
                        const currentTime = Number(videoElement.currentTime.toFixed(1));

                        const definedMap = hapticMap[currentTime.toString()];

                        if (definedMap !== undefined && hapticData.last !== currentTime) {
                            window.navigator.vibrate(definedMap);
                            hapticData.last = currentTime;
                        } else {
                            hapticData.entries.forEach(([startTime, duration]) => {
                                let start = parseFloat(startTime);
                                let end = start + (duration / 1000);

                                if (currentTime >= start && currentTime <= end && hapticData.isInterrupt) {
                                    const remaining = Math.max(0, (end - currentTime) * 1000);
                                    window.navigator.vibrate(remaining);
                                }
                            });
                        }
                    }
                }, 100);
            } else {
                const msg = "Vibration not supported on this device/browser.";
                window.alert(msg);
                console.warn(msg);
                return;
            }

            videoElement.addEventListener("pause", () => {
                window.navigator.vibrate(0);
                hapticData.isInterrupt = true;
            });

            videoElement.addEventListener("seeked", () => {
                window.navigator.vibrate(0);
                hapticData.isInterrupt = true;
            });

        } catch(err) {
            window.alert(err.message);
            console.error(err.message);
            return;
        }
    }
}
