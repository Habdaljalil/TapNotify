import * as Haptics from "expo-haptics";

export default async function triggerArrival(stationName: string) {
  await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

  console.log(`Approaching ${stationName}`);
}
