// types.ts
export type Station = {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  status: "pending" | "complete";
};

export type Route = {
  id: string;
  name: string;
  stations: Station[];
};
