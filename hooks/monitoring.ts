import { Route } from "@/types/types";
import getDistanceMeters from "@/utils/haversine";
import * as Location from "expo-location";
import { useEffect, useState } from "react";

export function useRouteMonitor(route: Route | null) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (!route) return;

    let subscription: Location.LocationSubscription;

    async function startTracking() {
      await Location.requestForegroundPermissionsAsync();

      subscription = await Location.watchPositionAsync(
        { accuracy: Location.Accuracy.High, distanceInterval: 50 },
        (location) => {
          const station = route.stations[currentIndex];
          if (!station) return;

          const distance = getDistanceMeters(
            location.coords.latitude,
            location.coords.longitude,
            station.latitude,
            station.longitude,
          );

          const secondsAway = distance / 20;

          if (secondsAway <= 300) {
            triggerArrival(station.name);
            markComplete(route, currentIndex);
            setCurrentIndex((prev) => prev + 1);
          }
        },
      );
    }

    startTracking();

    return () => {
      subscription?.remove();
    };
  }, [route, currentIndex]);
}
