// index.tsx
import {
  AccessibleDropdown,
  DropdownItem,
} from "@/components/AccessibleDropdown";
import { triggerArrivalAlert } from "@/hooks/arrivalAlert";
import { Audio } from "expo-av";
import { useEffect, useState } from "react";
import { Button, View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

export default function Home() {
  // Mock train schedules
  useEffect(() => {
    Audio.setAudioModeAsync({
      playsInSilentModeIOS: true,
    });
  }, []);
  const mockSchedules: DropdownItem[] = [
    {
      id: "1",
      label: "Newark Penn - 9:00 AM",
      value: { station: "Newark Penn", time: "09:00" },
    },
    {
      id: "2",
      label: "Trenton - 9:30 AM",
      value: { station: "Trenton", time: "09:30" },
    },
    {
      id: "3",
      label: "Princeton Junction - 10:00 AM",
      value: { station: "Princeton Junction", time: "10:00" },
    },
  ];

  const [selected, setSelected] = useState<DropdownItem | null>(null);

  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1 }}>
        <View
          style={{
            flex: 1,
            justifyContent: "center",
            alignItems: "center",
            padding: 20,
            backgroundColor: "#fff",
          }}
        >
          {/* Dropdown */}
          <AccessibleDropdown
            label="Select train schedule"
            items={mockSchedules}
            selectedId={selected?.id ?? ""}
            onSelect={(item) => setSelected(item)}
            //additionalStyles={{ width: "90%" }}
          />

          {/* Button
          <AccessibleButton
            label="Confirm selection"
            additionalStyles={{ marginTop: 20, width: "90%" }}
            onPress={() => {
              if (selected) console.log("User selected:", selected);
              else console.log("No selection yet");
            }}
          /> */}
          {/* <HapticsTest /> */}
          {/* <SoundTest /> */}
          <Button
            title="Simulate 5-Minute Arrival"
            onPress={() => triggerArrivalAlert("Princeton Junction")}
          />
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
