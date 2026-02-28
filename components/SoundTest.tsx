import { Audio } from "expo-av";
import { useState } from "react";
import { Button, View } from "react-native";

export default function SoundTest() {
  const [sound, setSound] = useState<Audio.Sound | null>(null);

  async function playSound() {
    const { sound } = await Audio.Sound.createAsync(
      require("../assets/arrival.mp3"),
    );

    setSound(sound);
    await sound.playAsync();
  }

  return (
    <View style={{ marginTop: 40 }}>
      <Button title="Test Arrival Sound" onPress={playSound} />
    </View>
  );
}
