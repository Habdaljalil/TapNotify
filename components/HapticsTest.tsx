import * as Haptics from "expo-haptics";
import { Button, View } from "react-native";

export default function HapticsTest() {
  return (
    <View style={{ marginTop: 40 }}>
      <Button
        title="Test Success Haptic"
        onPress={async () => {
          await Haptics.notificationAsync(
            Haptics.NotificationFeedbackType.Success,
          );
        }}
      />

      <Button
        title="Test Warning Haptic"
        onPress={async () => {
          await Haptics.notificationAsync(
            Haptics.NotificationFeedbackType.Warning,
          );
        }}
      />

      <Button
        title="Test Heavy Impact"
        onPress={async () => {
          await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
        }}
      />
    </View>
  );
}
