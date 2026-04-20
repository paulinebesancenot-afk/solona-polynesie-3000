export type Archipelago = "Society" | "Tuamotu" | "Marquesas" | "Austral" | "Gambier";

export interface Island {
  id: string;
  name: string;
  archipelago: Archipelago;
  coordinates: { lat: number; lng: number };
  mainAttraction: string;
  funFact: string;
}
