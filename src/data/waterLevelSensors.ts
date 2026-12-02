export type WaterLevelSensor = {
  name: string;
  alternateNames?: string[];
  municipality: string;
  province: string;
  region: string;
  sensorType: string;
  status: 'Non-operational' | 'Not confirmed';
  latitude?: number;
  longitude?: number;
  elevationMeters?: number;
  locationNote?: string;
  dataNote: string;
  sourceUrl: string;
  locationSourceUrl?: string;
};

const philsensorsUrl = 'https://philsensors.asti.dost.gov.ph/site/data';

// Sipocot WLMS stations found in the public PhilSensors station references.
// The Tara Bridge values below were transcribed from the user-provided
// PhilSensors screenshot. Calagbangan coordinates identify the bridge only;
// they are not verified sensor coordinates.
export const sipocotWaterLevelSensors: WaterLevelSensor[] = [
  {
    name: 'Tara Bridge',
    municipality: 'Sipocot',
    province: 'Camarines Sur',
    region: 'Region V',
    sensorType: 'Waterlevel',
    status: 'Non-operational',
    latitude: 13.754128,
    longitude: 122.974705,
    elevationMeters: 25.05,
    dataNote:
      'The supplied PhilSensors screenshot shows NON-OPERATIONAL. The visible May 24, 2022 data rows show ERR, so no valid water-level reading is listed.',
    sourceUrl: philsensorsUrl,
  },
  {
    name: 'Calagbangan Bridge',
    alternateNames: ['Calagbanganan Bridge'],
    municipality: 'Sipocot',
    province: 'Camarines Sur',
    region: 'Region V',
    sensorType: 'Waterlevel',
    status: 'Not confirmed',
    latitude: 13.83918,
    longitude: 122.96115,
    locationNote: 'Approximate bridge coordinates; sensor coordinates not confirmed.',
    dataNote:
      'Listed as a Sipocot water-level station in a public PhilSensors data request. Current status and readings were not visible in the supplied screenshot.',
    sourceUrl:
      'https://www.foi.gov.ph/agencies/asti/request-for-bicol-river-basin-philsensors-rainfall-and-water-level-data-for-thesis/',
    locationSourceUrl: 'https://mapcarta.com/W1008754540',
  },
];
