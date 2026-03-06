import { triggerArrivalAlert } from "@/hooks/arrivalAlert";
import { Trip } from "@/types/types";
import getDistanceMeters from "@/utils/haversine";
import * as Location from "expo-location";
import { useEffect, useRef } from "react";

const ARRIVAL_THRESHOLD_METERS = 250;
const DEV_MOCK_MODE = __DEV__ && true;

export function useTripMonitor(trip: Trip | null, onArrive: () => void) {
  const arrivalTriggered = useRef(false);

  useEffect(() => {
    if (!trip || trip.state !== "on_train") return;

    arrivalTriggered.current = false;

    // -------------------------
    // 🧪 MOCK MODE
    // -------------------------
    if (DEV_MOCK_MODE) {
      let fakeDistance = 1500;

      const interval = setInterval(async () => {
        fakeDistance -= 150;

        console.log("Mock distance:", fakeDistance);

        if (
          fakeDistance <= ARRIVAL_THRESHOLD_METERS &&
          !arrivalTriggered.current
        ) {
          arrivalTriggered.current = true;

          const station = trip.route.segments[trip.currentIndex];

          await triggerArrivalAlert(station.name);
          onArrive();
          clearInterval(interval);
        }
      }, 1000);

      return () => clearInterval(interval);
    }

    // -------------------------
    // 📍 REAL GPS MODE
    // -------------------------

    let subscription: Location.LocationSubscription;

    async function startTracking() {
      const { status } = await Location.requestForegroundPermissionsAsync();

      if (status !== "granted") return;

      subscription = await Location.watchPositionAsync(
        {
          accuracy: Location.Accuracy.High,
          distanceInterval: 50,
        },
        async (location) => {
          const station = trip.route.segments[trip.currentIndex];

          const distance = getDistanceMeters(
            location.coords.latitude,
            location.coords.longitude,
            station.latitude,
            station.longitude,
          );

          console.log("Real distance:", distance);

          if (
            distance <= ARRIVAL_THRESHOLD_METERS &&
            !arrivalTriggered.current
          ) {
            arrivalTriggered.current = true;

            await triggerArrivalAlert(station.name);
            onArrive();
          }
        },
      );
    }

    startTracking();

    return () => {
      subscription?.remove();
    };
  }, [trip]);
}
