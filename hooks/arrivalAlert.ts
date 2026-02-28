import { Audio } from "expo-av";
import * as Haptics from "expo-haptics";
import { AccessibilityInfo } from "react-native";

const HAPTIC_REPEAT = 25; // how many times the haptic should be triggered

export async function triggerArrivalAlert(stationName: string) {
  try {
    playAnnouncmentAsync(stationName);
    // 1️⃣ Strong vibration
    await strongArrivalHaptic();

    // 2️⃣ Accessibility announcement
    // 3️⃣ Play sound
    const { sound } = await Audio.Sound.createAsync(
      require("../assets/arrival.mp3"),
    );

    await sound.playAsync();
    playAnnouncmentAsync(stationName);
    // 4️⃣ Cleanup after playback
    sound.setOnPlaybackStatusUpdate((status) => {
      if (status.isLoaded && status.didJustFinish) {
        sound.unloadAsync();
      }
    });

    console.log(`Arrival alert triggered for ${stationName}`);
  } catch (error) {
    console.error("Arrival alert failed:", error);
  }
}

async function strongArrivalHaptic() {
  await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);

  for (let i = 0; i < HAPTIC_REPEAT; i++) {
    await new Promise((res) => setTimeout(res, 75));

    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
  }
}

function playAnnouncmentAsync(stationName: string) {
  AccessibilityInfo.announceForAccessibility(`Approaching ${stationName}`);
}
