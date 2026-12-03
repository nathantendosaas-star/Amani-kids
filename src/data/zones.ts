import { DeliveryZone } from "../types/store";

export const DELIVERY_ZONES: DeliveryZone[] = [
  { id: "ntinda", name: "Ntinda", fee: 5000, eta: "30–60 min", isPlaceholder: true },
  { id: "kiwatule", name: "Kiwatule", fee: 5000, eta: "30–60 min", isPlaceholder: true },
  { id: "bukoto", name: "Bukoto", fee: 6000, eta: "45–75 min", isPlaceholder: true },
  { id: "naguru-nakawa", name: "Naguru / Nakawa", fee: 7000, eta: "60–90 min", isPlaceholder: true },
  { id: "kololo-nakasero", name: "Kololo / Nakasero", fee: 8000, eta: "60–90 min", isPlaceholder: true },
  { id: "kampala-central", name: "Kampala Central", fee: 8000, eta: "60–90 min", isPlaceholder: true },
  { id: "entebbe-road", name: "Entebbe Road", fee: 12000, eta: "90–150 min", isPlaceholder: true },
  { id: "other", name: "Other area (confirm on WhatsApp)", fee: null, eta: "Confirmed via WhatsApp", isPlaceholder: true },
];
