// types.ts

export type Station = {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
};

export type Route = {
  id: string;
  name: string;
  segments: Station[];
};

export type TripState =
  | "idle"
  | "waiting_to_board"
  | "on_train"
  | "arriving"
  | "completed";

export type Trip = {
  route: Route;
  currentIndex: number;
  state: TripState;
};
