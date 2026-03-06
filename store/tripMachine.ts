// tripMachine.ts
import { Route, Trip, TripState } from "@/types/types";

export function createTrip(route: Route): Trip {
  return {
    route,
    currentIndex: 0,
    state: "waiting_to_board",
  };
}

export function advanceSegment(trip: Trip): Trip {
  const nextIndex = trip.currentIndex + 1;

  if (nextIndex >= trip.route.segments.length) {
    return { ...trip, state: "completed" };
  }

  return {
    ...trip,
    currentIndex: nextIndex,
    state: "waiting_to_board",
  };
}

export function setTripState(trip: Trip, state: TripState): Trip {
  return { ...trip, state };
}
