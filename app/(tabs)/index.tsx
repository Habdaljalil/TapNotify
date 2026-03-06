// Home.tsx
import { useTheme } from "@react-navigation/native";
import { Audio } from "expo-av";
import { useEffect, useState } from "react";
import { Button, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useTripMonitor } from "@/hooks/useTripMonitor";
import { advanceSegment, createTrip, setTripState } from "@/store/tripMachine";
import { Route, Trip } from "@/types/types";

export default function Home() {
  const [trip, setTrip] = useState<Trip | null>(null);
  const { colors } = useTheme();

  useEffect(() => {
    Audio.setAudioModeAsync({
      playsInSilentModeIOS: true,
    });
  }, []);

  const mockRoute: Route = {
    id: "1",
    name: "Ridgewood → Princeton Junction",
    segments: [
      {
        id: "ridgewood",
        name: "Ridgewood",
        latitude: 40.982,
        longitude: -74.116,
      },
      {
        id: "newark",
        name: "Newark Penn",
        latitude: 40.734,
        longitude: -74.164,
      },
      {
        id: "princeton",
        name: "Princeton Junction",
        latitude: 40.315,
        longitude: -74.619,
      },
    ],
  };

  function handleArrival() {
    if (!trip) return;
    setTrip(advanceSegment(trip));
  }

  useTripMonitor(trip, handleArrival);

  if (!trip) {
    return (
      <SafeAreaView
        style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
      >
        <Button
          title="Start Route"
          onPress={() => setTrip(createTrip(mockRoute))}
        />
      </SafeAreaView>
    );
  }

  const currentStation = trip.route.segments[trip.currentIndex];

  return (
    <SafeAreaView
      style={{ flex: 1, padding: 24, backgroundColor: colors.background }}
    >
      <View style={{ flex: 1, justifyContent: "center" }}>
        <Text style={{ fontSize: 32, fontWeight: "bold", color: colors.text }}>
          CURRENT SEGMENT
        </Text>

        <Text style={{ fontSize: 28, marginTop: 20, color: colors.text }}>
          {currentStation.name}
        </Text>

        <Text style={{ fontSize: 20, marginTop: 10, color: colors.text }}>
          Status: {trip.state}
        </Text>

        {trip.state === "waiting_to_board" && (
          <Button
            title="I'm On Board"
            onPress={() => setTrip(setTripState(trip, "on_train"))}
          />
        )}

        {trip.state === "completed" && (
          <Text style={{ fontSize: 28, marginTop: 20 }}>Trip Completed</Text>
        )}
      </View>
    </SafeAreaView>
  );
}
