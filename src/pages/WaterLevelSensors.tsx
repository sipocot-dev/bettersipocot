import { useMemo, useState } from 'react';
import { ExternalLink, MapPin, Radio, Search, Waves } from 'lucide-react';
import SEO from '../components/SEO';
import Section from '../components/ui/Section';
import { sipocotPhilsensorsStations } from '../data/waterLevelSensors';

const mapsUrl = (latitude?: number, longitude?: number, name = 'Sipocot') =>
  latitude != null && longitude != null
    ? `https://www.google.com/maps?q=${latitude},${longitude}`
    : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${name}, Sipocot, Camarines Sur`)}`;

export default function WaterLevelSensors() {
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState('All');
  const [sensorType, setSensorType] = useState('All');

  const filtered = useMemo(() => sipocotPhilsensorsStations.filter(sensor => {
    const searchText = `${sensor.name} ${sensor.alternateNames?.join(' ') ?? ''} ${sensor.municipality} ${sensor.province} ${sensor.sensorType}`.toLowerCase();
    return searchText.includes(query.trim().toLowerCase())
      && (status === 'All' || sensor.status === status)
      && (sensorType === 'All' || sensor.sensorType === sensorType);
  }), [query, status, sensorType]);

  const waterLevelCount = sipocotPhilsensorsStations.filter(sensor => sensor.sensorType === 'Waterlevel').length;
  const rainSensorCount = sipocotPhilsensorsStations.filter(sensor => sensor.sensorType === 'Rain2').length;

  return <>
    <SEO
      title="PhilSensors Stations in Sipocot"
      description="Find PhilSensors water-level and rainfall monitoring stations in Sipocot, Camarines Sur, with published station types, status, and data sources."
      keywords="Sipocot water level sensor, Sipocot rainfall sensor, Sipocot flood monitoring, Tara Bridge sensor, Calagbangan Bridge sensor, PhilSensors"
    />
    <header className="bg-[#0b3b8c] text-white">
      <div className="container mx-auto px-4 py-10">
        <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-blue-100">BetterSipocot · PhilSensors</p>
        <h1 className="text-3xl font-bold sm:text-4xl">Monitoring Stations in Sipocot</h1>
        <p className="mt-3 max-w-3xl text-blue-100">Browse PhilSensors water-level and rain monitoring stations identified in Sipocot, Camarines Sur. Filter by sensor type and check the source for live status and current readings.</p>
      </div>
    </header>

    <Section className="px-4 py-8">
      <div className="mb-6 grid gap-3 sm:grid-cols-3">
        {[
          { label: 'Sipocot stations listed', value: sipocotPhilsensorsStations.length, icon: Radio },
          { label: 'Waterlevel sensors', value: waterLevelCount, icon: Waves },
          { label: 'Rain2 sensors', value: rainSensorCount, icon: MapPin },
        ].map(item => <div key={item.label} className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
          <div className="flex items-center gap-2 text-sm text-gray-500"><item.icon className="h-4 w-4 text-primary-700"/>{item.label}</div>
          <p className="mt-2 text-2xl font-bold text-gray-900">{item.value}</p>
        </div>)}
      </div>

      <div className="mb-5 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-relaxed text-amber-950">
        <strong>Data and safety note:</strong> This is a reference directory, not a live flood-warning service. The station list is filtered to Sipocot and includes different sensor types. The Tara Bridge status and coordinates are transcribed from the supplied PhilSensors screenshot. The Calagbangan entry is identified in a public station data request; its map pin marks the bridge and is approximate, not a verified sensor position. The visible Tara Bridge records return ERR, so this page does not display a water-level measurement.
      </div>

      <div className="mb-4 flex flex-col gap-3 sm:flex-row">
        <label className="relative min-w-0 flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400"/>
          <input value={query} onChange={event => setQuery(event.target.value)} placeholder="Search station or municipality..." className="w-full rounded-lg border border-gray-300 bg-white py-2.5 pl-9 pr-3 text-sm outline-none focus:border-primary-600 focus:ring-2 focus:ring-primary-100"/>
        </label>
        <select aria-label="Filter by station status" value={status} onChange={event => setStatus(event.target.value)} className="rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm">
          <option>All</option>
          <option>Non-operational</option>
          <option>Not confirmed</option>
        </select>
        <select aria-label="Filter by sensor type" value={sensorType} onChange={event => setSensorType(event.target.value)} className="rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm">
          <option value="All">All sensor types</option>
          <option>Waterlevel</option>
          <option>Rain2</option>
        </select>
      </div>

      <p className="mb-3 text-sm text-gray-500">Showing {filtered.length} of {sipocotPhilsensorsStations.length} PhilSensors stations filtered to Sipocot</p>

      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[950px] text-left text-sm">
            <thead className="bg-gray-100 text-xs uppercase tracking-wide text-gray-600"><tr>
              <th className="px-4 py-3">Station</th><th className="px-4 py-3">Type</th><th className="px-4 py-3">Region</th><th className="px-4 py-3">Status shown</th><th className="px-4 py-3">Elevation</th><th className="px-4 py-3">Coordinates</th><th className="px-4 py-3">Data and source</th>
            </tr></thead>
            <tbody className="divide-y divide-gray-100">{filtered.map(sensor => <tr key={sensor.name} className="align-top hover:bg-gray-50">
              <td className="px-4 py-3"><span className="font-semibold text-gray-900">{sensor.name}</span>{sensor.alternateNames?.map(name => <span key={name} className="mt-1 block text-xs text-gray-500">Also listed as {name}</span>)}<span className="mt-1 block text-xs text-gray-500">{sensor.municipality}, {sensor.province}</span></td>
              <td className="px-4 py-3">{sensor.sensorType}</td><td className="px-4 py-3">{sensor.region}</td>
              <td className="px-4 py-3"><span className={`inline-flex rounded-full px-2 py-1 text-xs font-semibold ${sensor.status === 'Non-operational' ? 'bg-red-100 text-red-800' : 'bg-gray-100 text-gray-700'}`}>{sensor.status}</span></td>
              <td className="px-4 py-3">{sensor.elevationMeters != null ? `${sensor.elevationMeters.toFixed(2)} m` : 'Not published'}</td>
              <td className="px-4 py-3">{sensor.latitude != null && sensor.longitude != null ? <>
                <span className="block tabular-nums">{sensor.latitude.toFixed(6)}, {sensor.longitude.toFixed(6)}</span>
                {sensor.locationNote && <span className="mt-1 block max-w-[220px] text-xs text-amber-700">{sensor.locationNote}</span>}
                <a className="mt-1 inline-flex items-center gap-1 font-medium text-primary-700 hover:underline" href={mapsUrl(sensor.latitude, sensor.longitude, sensor.name)} target="_blank" rel="noreferrer">Open map <ExternalLink className="h-3 w-3"/></a>
                {sensor.locationSourceUrl && <a className="ml-3 inline-flex items-center gap-1 text-xs text-primary-700 hover:underline" href={sensor.locationSourceUrl} target="_blank" rel="noreferrer">Location source <ExternalLink className="h-3 w-3"/></a>}
              </> : 'Not published'}</td>
              <td className="max-w-md px-4 py-3"><p className="leading-relaxed text-gray-700">{sensor.dataNote}</p><a className="mt-2 inline-flex items-center gap-1 font-semibold text-primary-700 hover:underline" href={sensor.sourceUrl} target="_blank" rel="noreferrer">Open PhilSensors source <ExternalLink className="h-3 w-3"/></a></td>
            </tr>)}</tbody>
          </table>
        </div>
        {filtered.length === 0 && <p className="p-10 text-center text-sm text-gray-500">No stations match your search and status filter.</p>}
      </div>

      <div className="mt-8 rounded-xl border border-gray-200 bg-white p-5">
        <h2 className="font-bold text-gray-900">Sources</h2>
        <ul className="mt-3 space-y-2 text-sm">
          <li><a className="font-semibold text-primary-700 hover:underline" href="https://philsensors.asti.dost.gov.ph/site/data" target="_blank" rel="noreferrer">DOST-ASTI PhilSensors data visualization <ExternalLink className="inline h-3 w-3"/></a></li>
          <li><a className="font-semibold text-primary-700 hover:underline" href="https://www.foi.gov.ph/agencies/asti/request-for-bicol-river-basin-philsensors-rainfall-and-water-level-data-for-thesis/" target="_blank" rel="noreferrer">DOST-ASTI FOI station list for the Bicol River Basin <ExternalLink className="inline h-3 w-3"/></a></li>
        </ul>
      </div>
    </Section>
  </>;
}
