import { Route } from "@/types/types";

export const mockRoute: Route = {
  id: "nec-1",
  name: "Northeast Corridor",
  stations: [
    {
      id: "nwk",
      name: "Newark Penn",
      latitude: 40.7347,
      longitude: -74.1646,
      status: "pending",
    },
    {
      id: "prj",
      name: "Princeton Junction",
      latitude: 40.3173,
      longitude: -74.619,
      status: "pending",
    },
    {
      id: "tre",
      name: "Trenton",
      latitude: 40.217,
      longitude: -74.7429,
      status: "pending",
    },
  ],
};
